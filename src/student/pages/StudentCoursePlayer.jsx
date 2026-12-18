import { ArrowLeft, ArrowRight, Check, ChevronDown, CircleCheck, Circle, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Meta } from "../../components/editorial";
import useLanguage from "../../i18n/useLanguage";
import LockedContent from "../components/LockedContent";
import MaterialCard from "../components/MaterialCard";
import MaterialPreviewDrawer from "../components/MaterialPreviewDrawer";
import StudentPageHeader from "../components/StudentPageHeader";
import { getCourseById, getStudentById, maskPhone, studentTutes } from "../data/studentMockData";
import { formatLkr, subjectLabel } from "../lib/catalog";

const WATERMARK_INTERVAL_MS = 12_000;
/* Four inset positions; the watermark jumps between them (no animated layout). */
const WATERMARK_SPOTS = [
  "top-[22%] left-[6%]",
  "top-[22%] right-[6%]",
  "bottom-[22%] right-[6%]",
  "bottom-[22%] left-[6%]",
];

const pad = (value) => String(value).padStart(2, "0");

function toSeconds(duration) {
  const [minutes, seconds] = duration.split(":").map(Number);
  return minutes * 60 + seconds;
}

function formatClock(totalSeconds) {
  return `${pad(Math.floor(totalSeconds / 60))}:${pad(totalSeconds % 60)}`;
}

function progressKey(studentId, courseId) {
  return `lessonflow-progress:${studentId}:${courseId}`;
}

function readProgress(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function BackLink() {
  const { t } = useLanguage();
  return (
    <Link
      to="/student/courses"
      className="meta -ml-2 mb-3 inline-flex min-h-11 items-center gap-2 px-2 text-ink transition-colors duration-150 hover:text-brand"
    >
      <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
      {t("backToCourses")}
    </Link>
  );
}

/**
 * Route guard first: unknown course → not found, unpurchased → paywall.
 * The player (stage, watermark, attachments) only mounts after both checks pass.
 */
export default function StudentCoursePlayer() {
  const { courseId } = useParams();
  const { t } = useLanguage();
  const student = getStudentById(sessionStorage.getItem("student-id"));
  const course = getCourseById(courseId);

  if (!course) {
    return (
      <div>
        <BackLink />
        <StudentPageHeader eyebrow={t("courses")} title={t("courseNotFound")} description={t("courseNotFoundMessage")} />
        <Link to="/student/courses" className="btn mt-6">
          {t("backToCourses")}
        </Link>
      </div>
    );
  }

  if (!student.purchasedCourseIds.includes(course.id)) {
    return <CoursePaywall course={course} />;
  }

  return <CourseTheater key={course.id} course={course} student={student} />;
}

function CoursePaywall({ course }) {
  const { t } = useLanguage();
  const facts = [
    [t("lessons"), course.lessonCount],
    [t("duration"), course.totalDuration],
    [t("price"), formatLkr(course.priceLkr)],
  ];

  return (
    <div>
      <BackLink />
      <StudentPageHeader
        eyebrow={subjectLabel(t, course.subject)}
        title={course.title}
        description={course.description}
      />

      <section className="surface-card mt-6 max-w-3xl">
        <div className="p-5">
          <LockedContent reason={t("courseLocked")} showPaymentLink={false} />
        </div>
        <dl className="grid grid-cols-3 divide-x divide-hairline border-y border-hairline">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-surface px-5 py-4">
              <dt className="meta">{label}</dt>
              <dd className="mt-2 text-base font-medium text-ink tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <ol className="px-5 py-4">
          {course.modules.map((module, index) => (
            <li key={module.id} className="flex gap-4 py-1.5 text-sm text-ink">
              <span className="font-mono text-[11px] text-stone tabular-nums">{pad(index + 1)}</span>
              {module.title}
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-3 border-t border-hairline p-5">
          <Link to="/student/payments" className="btn">
            {t("goToPayments")}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <Link to="/student/courses" className="btn btn-ghost">
            {t("backToCourses")}
          </Link>
        </div>
      </section>
    </div>
  );
}

function CourseTheater({ course, student }) {
  const { t } = useLanguage();
  const lessons = course.modules.flatMap((module, moduleIndex) =>
    module.lessons.map((lesson, lessonIndex) => ({
      ...lesson,
      moduleTitle: module.title,
      code: `${pad(moduleIndex + 1)}.${pad(lessonIndex + 1)}`,
    })),
  );
  const storageKey = progressKey(student.id, course.id);

  const [activeId, setActiveId] = useState(lessons[0].id);
  const [completedIds, setCompletedIds] = useState(() => readProgress(storageKey));
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [spot, setSpot] = useState(0);
  const [syllabusOpen, setSyllabusOpen] = useState(true);
  const [closedModules, setClosedModules] = useState([]);
  const [tab, setTab] = useState("materials");
  const [previewing, setPreviewing] = useState(null);

  const activeIndex = lessons.findIndex((lesson) => lesson.id === activeId);
  const activeLesson = lessons[activeIndex];
  const nextLesson = lessons[activeIndex + 1];
  const lessonSeconds = toSeconds(activeLesson.duration);
  const ended = elapsed >= lessonSeconds;
  const isPlaying = playing && !ended;
  const isCompleted = completedIds.includes(activeId);
  const completedCount = lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
  const attachedTutes = studentTutes.filter((tute) => activeLesson.attachedTuteIds.includes(tute.id));

  // Mock playback clock. The interval only exists while playing; switching
  // lessons or reaching the end flips isPlaying and the cleanup clears it.
  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => setElapsed((seconds) => seconds + 1), 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Forensic watermark hops corners every 12s; it stays put for reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => setSpot((current) => (current + 1) % WATERMARK_SPOTS.length), WATERMARK_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  function selectLesson(id) {
    setActiveId(id);
    setElapsed(0);
    setPlaying(false);
  }

  function togglePlayback() {
    if (ended) setElapsed(0);
    setPlaying(!isPlaying);
  }

  function toggleComplete() {
    const next = isCompleted ? completedIds.filter((id) => id !== activeId) : [...completedIds, activeId];
    setCompletedIds(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Private mode or full storage: progress still works for this visit. */
    }
  }

  function toggleModule(id) {
    setClosedModules((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function handleTabKey(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const nextTab = tab === "materials" ? "about" : "materials";
    setTab(nextTab);
    document.getElementById(`course-tab-${nextTab}`)?.focus();
  }

  const progress = lessons.length ? completedCount / lessons.length : 0;
  const playback = Math.min(elapsed, lessonSeconds) / lessonSeconds;

  return (
    <div>
      <BackLink />
      <StudentPageHeader
        eyebrow={subjectLabel(t, course.subject)}
        title={course.title}
        action={
          <div className="w-full sm:w-64">
            <p className="meta text-ink tabular-nums">
              {t("progressSummary", { completed: completedCount, total: lessons.length })}
            </p>
            <div
              role="progressbar"
              aria-label={t("courseContents")}
              aria-valuemin={0}
              aria-valuemax={lessons.length}
              aria-valuenow={completedCount}
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-hairline"
            >
              <div
                className="h-full origin-left bg-brand transition-transform duration-200 ease-inertia"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>
        }
      />

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          {/* Obsidian theater stage: mock clock only, zero video network requests. */}
          <section
            aria-label={t("videoStageLabel")}
            className="obsidian relative flex aspect-video flex-col justify-between overflow-hidden rounded-t-xl border border-hairline bg-paper p-5 text-ink select-none sm:p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <Meta className="truncate text-ink">
                {activeLesson.code} · {activeLesson.moduleTitle}
              </Meta>
              <Meta className="shrink-0 tabular-nums">{activeLesson.duration}</Meta>
            </div>

            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={togglePlayback}
                aria-pressed={isPlaying}
                className="inline-flex min-h-14 items-center gap-3 rounded-full border border-hairline-strong bg-surface px-7 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle"
              >
                {isPlaying ? (
                  <Pause size={18} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Play size={18} strokeWidth={1.5} aria-hidden="true" />
                )}
                {isPlaying ? t("pause") : t("play")}
              </button>
              <p className="font-mono text-xs text-stone tabular-nums" aria-live="off">
                {formatClock(Math.min(elapsed, lessonSeconds))} / {activeLesson.duration}
              </p>
            </div>

            <div>
              <div aria-hidden="true" className="h-px bg-hairline">
                <div
                  className="h-full origin-left bg-brand transition-transform duration-200 ease-linear"
                  style={{ transform: `scaleX(${playback})` }}
                />
              </div>
              <p className="meta mt-2 hidden sm:block">{t("lessonPlayerNote")}</p>
            </div>

            <p
              key={spot}
              aria-hidden="true"
              data-testid="watermark"
              className={`overlay-in pointer-events-none absolute font-mono text-[11px] whitespace-nowrap text-ink/35 select-none ${WATERMARK_SPOTS[spot]}`}
            >
              {student.id} · {maskPhone(student.phone)}
            </p>
          </section>

          <div className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-t-none border-t-0 p-4 sm:p-5">
            <div className="min-w-0 flex-1 basis-64">
              <h2 className="text-lg font-medium tracking-tight text-ink">{activeLesson.title}</h2>
              <p className="mt-1 text-sm text-stone">{activeLesson.summary}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={toggleComplete}
                aria-pressed={isCompleted}
                className={
                  isCompleted
                    ? "btn border-success-border bg-success-soft text-success hover:border-success hover:bg-success-soft"
                    : "btn btn-ghost"
                }
              >
                <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                {isCompleted ? t("completed") : t("markComplete")}
              </button>
              <button
                type="button"
                onClick={() => nextLesson && selectLesson(nextLesson.id)}
                disabled={!nextLesson}
                className="btn disabled:cursor-not-allowed disabled:opacity-50"
              >
                {t("nextLesson")}
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <section className="surface-card mt-4">
            <div role="tablist" aria-label={activeLesson.title} className="flex border-b border-hairline">
              {[
                ["materials", t("attachedMaterials")],
                ["about", t("aboutCourse")],
              ].map(([id, label]) => (
                <button
                  key={id}
                  id={`course-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  aria-controls={`course-panel-${id}`}
                  tabIndex={tab === id ? 0 : -1}
                  onClick={() => setTab(id)}
                  onKeyDown={handleTabKey}
                  className={`-mb-px min-h-11 border-b-2 px-4 text-sm transition-colors duration-150 sm:px-5 ${
                    tab === id ? "border-brand font-medium text-brand" : "border-transparent text-stone hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === "materials" ? (
              <div id="course-panel-materials" role="tabpanel" aria-labelledby="course-tab-materials">
                {attachedTutes.length > 0 ? (
                  <ul>
                    {attachedTutes.map((tute) => (
                      <MaterialCard
                        key={tute.id}
                        material={tute}
                        paymentStatus={student.paymentStatus}
                        type="Tute"
                        onOpen={setPreviewing}
                      />
                    ))}
                  </ul>
                ) : (
                  <p className="px-5 py-6 text-sm text-stone">{t("noAttachedMaterials")}</p>
                )}
              </div>
            ) : (
              <div id="course-panel-about" role="tabpanel" aria-labelledby="course-tab-about" className="p-5">
                <p className="text-sm text-ink">{course.description}</p>
                <p className="meta mt-3 tabular-nums">
                  {t("lessonsCount", { count: course.lessonCount })} · {course.totalDuration}
                </p>
              </div>
            )}
          </section>
        </div>

        <aside className="surface-card h-fit lg:sticky lg:top-8 lg:col-span-4">
          <button
            type="button"
            onClick={() => setSyllabusOpen((open) => !open)}
            aria-expanded={syllabusOpen}
            aria-controls="course-syllabus"
            className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left"
          >
            <span className="text-sm font-medium text-ink">{t("courseContents")}</span>
            <span className="flex items-center gap-3">
              <Meta className="tabular-nums">{t("lessonsCount", { count: lessons.length })}</Meta>
              <ChevronDown
                size={16}
                strokeWidth={1.5}
                aria-hidden="true"
                className={`text-stone transition-transform duration-150 ${syllabusOpen ? "rotate-180" : ""}`}
              />
            </span>
          </button>

          {syllabusOpen && (
            <div id="course-syllabus" className="border-t border-hairline">
              {course.modules.map((module, moduleIndex) => {
                const open = !closedModules.includes(module.id);
                return (
                  <div key={module.id}>
                    <button
                      type="button"
                      onClick={() => toggleModule(module.id)}
                      aria-expanded={open}
                      aria-controls={`${module.id}-lessons`}
                      className="flex min-h-11 w-full items-center justify-between gap-3 border-b border-hairline bg-paper px-4 py-2 text-left"
                    >
                      <span className="min-w-0">
                        <span className="meta block">{t("module", { index: pad(moduleIndex + 1) })}</span>
                        <span className="mt-0.5 block text-sm font-medium text-ink">{module.title}</span>
                      </span>
                      <ChevronDown
                        size={14}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`shrink-0 text-stone transition-transform duration-150 ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                    {open && (
                      <ul id={`${module.id}-lessons`}>
                        {module.lessons.map((lesson) => {
                          const flat = lessons.find((item) => item.id === lesson.id);
                          const active = lesson.id === activeId;
                          const done = completedIds.includes(lesson.id);
                          return (
                            <li key={lesson.id}>
                              <button
                                type="button"
                                onClick={() => selectLesson(lesson.id)}
                                aria-current={active ? "true" : undefined}
                                className={`flex min-h-12 w-full items-start gap-3 border-b border-l-2 border-b-hairline px-4 py-3 text-left transition-colors duration-150 ${
                                  active
                                    ? "border-l-brand bg-brand-soft"
                                    : "border-l-transparent hover:bg-surface-subtle"
                                }`}
                              >
                                {done ? (
                                  <CircleCheck
                                    size={16}
                                    strokeWidth={1.75}
                                    className="mt-0.5 shrink-0 text-success"
                                    aria-label={t("completed")}
                                  />
                                ) : (
                                  <Circle size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-hairline" aria-hidden="true" />
                                )}
                                <span className="min-w-0 flex-1">
                                  <span className="font-mono text-[11px] text-stone">{flat.code}</span>
                                  <span className={`block text-sm ${active ? "font-medium text-brand" : "text-ink"}`}>
                                    {lesson.title}
                                  </span>
                                </span>
                                <span className="shrink-0 font-mono text-[11px] text-stone tabular-nums">
                                  {lesson.duration}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>

      <MaterialPreviewDrawer material={previewing} type="Tute" student={student} onClose={() => setPreviewing(null)} />
    </div>
  );
}
