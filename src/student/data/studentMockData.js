export const students = [
  {
    id: "student-001",
    fullName: "Test Student",
    phone: "0771234567",
    email: "student@lessonflow.lk",
    grade: 10,
    school: "Test School",
    status: "active",
    paymentStatus: "paid",
    registrationDate: "2026-01-10",
    purchasedCourseIds: ["course-001"],
    payments: [
      {
        id: "payment-001",
        month: "September",
        year: 2026,
        amount: 2500,
        status: "paid",
        paymentDate: "2026-09-03",
        reference: "PAY-001",
      },
      {
        id: "payment-002",
        month: "August",
        year: 2026,
        amount: 2500,
        status: "paid",
        paymentDate: "2026-08-02",
        reference: "PAY-002",
      },
    ],
  },
];

export const studentClasses = [
  {
    id: "class-001",
    grade: 10,
    subject: "Mathematics",
    teacher: "Mr. Perera",
    date: "2026-09-15",
    time: "4:00 PM",
    zoomAvailable: true,
  },
  {
    id: "class-002",
    grade: 10,
    subject: "Science",
    teacher: "Ms. Silva",
    date: "2026-09-18",
    time: "5:00 PM",
    zoomAvailable: false,
  },
  {
    id: "class-003",
    grade: 11,
    subject: "Mathematics",
    teacher: "Mr. Perera",
    date: "2026-09-16",
    time: "6:00 PM",
    zoomAvailable: true,
  },
];

export const studentTutes = [
  {
    id: "tute-001",
    grade: 10,
    title: "Algebra Revision Tute",
    subject: "Mathematics",
    fileAvailable: true,
    requiresPayment: true,
  },
  {
    id: "tute-002",
    grade: 10,
    title: "Electricity Lesson Tute",
    subject: "Science",
    fileAvailable: true,
    requiresPayment: false,
  },
  {
    id: "tute-003",
    grade: 10,
    title: "Grammar Practice Tute",
    subject: "English",
    fileAvailable: false,
    requiresPayment: false,
  },
];

export const studentPapers = [
  {
    id: "paper-001",
    grade: 10,
    title: "Mathematics Term Test",
    subject: "Mathematics",
    year: 2025,
    paperType: "Term test",
    fileAvailable: true,
    requiresPayment: true,
  },
  {
    id: "paper-002",
    grade: 10,
    title: "Science Model Paper",
    subject: "Science",
    year: 2026,
    paperType: "Model paper",
    fileAvailable: true,
    requiresPayment: false,
  },
];

/** Sums "mm:ss" lesson durations into a "1h 42m" label. */
function totalDurationLabel(modules) {
  const seconds = modules
    .flatMap((module) => module.lessons)
    .reduce((sum, lesson) => {
      const [minutes, secs] = lesson.duration.split(":").map(Number);
      return sum + minutes * 60 + secs;
    }, 0);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.round((seconds % 3600) / 60);
  return hours ? `${hours}h ${minutes}m` : `${minutes}m`;
}

/** Derives lessonCount and totalDuration from the syllabus so they never drift. */
function withSyllabusTotals(course) {
  return {
    ...course,
    lessonCount: course.modules.reduce((sum, module) => sum + module.lessons.length, 0),
    totalDuration: totalDurationLabel(course.modules),
  };
}

export const studentCourses = [
  {
    id: "course-001",
    title: "Grade 10 Mathematics Revision",
    subject: "Mathematics",
    description: "Recorded lessons and revision exercises.",
    grade: 10,
    priceLkr: 3500,
    modules: [
      {
        id: "module-001",
        title: "Algebra foundations",
        lessons: [
          {
            id: "lesson-001",
            title: "Linear equations",
            duration: "18:40",
            summary: "Solving one-variable equations and checking answers by substitution.",
            attachedTuteIds: ["tute-001"],
          },
          {
            id: "lesson-002",
            title: "Simultaneous equations",
            duration: "22:15",
            summary: "Elimination and substitution methods with past-paper style questions.",
            attachedTuteIds: ["tute-001"],
          },
          {
            id: "lesson-003",
            title: "Factorisation drills",
            duration: "16:05",
            summary: "Common factors, difference of two squares and quadratic trinomials.",
            attachedTuteIds: [],
          },
        ],
      },
      {
        id: "module-002",
        title: "Geometry and measurement",
        lessons: [
          {
            id: "lesson-004",
            title: "Angles in polygons",
            duration: "20:30",
            summary: "Interior and exterior angle rules for regular and irregular polygons.",
            attachedTuteIds: [],
          },
          {
            id: "lesson-005",
            title: "Area and perimeter",
            duration: "24:10",
            summary: "Composite shapes, sectors and unit conversion in exam problems.",
            attachedTuteIds: ["tute-001"],
          },
        ],
      },
    ],
  },
  {
    id: "course-002",
    title: "Grade 10 Science Revision",
    subject: "Science",
    description: "Science theory lessons and model questions.",
    grade: 10,
    priceLkr: 3000,
    modules: [
      {
        id: "module-003",
        title: "Electricity",
        lessons: [
          {
            id: "lesson-006",
            title: "Current, voltage and resistance",
            duration: "19:20",
            summary: "Ohm's law, units and reading simple circuit diagrams.",
            attachedTuteIds: ["tute-002"],
          },
          {
            id: "lesson-007",
            title: "Series and parallel circuits",
            duration: "21:45",
            summary: "Combined resistance and current sharing in branched circuits.",
            attachedTuteIds: ["tute-002"],
          },
        ],
      },
      {
        id: "module-004",
        title: "Chemical reactions",
        lessons: [
          {
            id: "lesson-008",
            title: "Balancing equations",
            duration: "17:50",
            summary: "Conservation of mass and balancing word and symbol equations.",
            attachedTuteIds: [],
          },
          {
            id: "lesson-009",
            title: "Rates of reaction",
            duration: "23:05",
            summary: "Temperature, concentration and catalysts in model-paper questions.",
            attachedTuteIds: [],
          },
          {
            id: "lesson-010",
            title: "Acids and bases",
            duration: "18:35",
            summary: "Indicators, the pH scale and neutralisation reactions.",
            attachedTuteIds: [],
          },
        ],
      },
    ],
  },
].map(withSyllabusTotals);

export function normalizePhone(value) {
  const digits = value.replace(/\D/g, "");

  if (digits.startsWith("94") && digits.length === 11) {
    return `0${digits.slice(2)}`;
  }

  return digits;
}

export function findStudentByPhone(phone) {
  const normalizedPhone = normalizePhone(phone);
  return students.find((student) => student.phone === normalizedPhone) ?? null;
}

/** Phone ("077 123 4567", "+94771234567") or email ("Student@LessonFlow.lk"). */
export function findStudentByIdentifier(identifier) {
  const value = String(identifier ?? "").trim();
  if (value.includes("@")) {
    const email = value.toLowerCase();
    return students.find((student) => student.email?.toLowerCase() === email) ?? null;
  }
  return findStudentByPhone(value);
}

/**
 * Prototype only: every mock account shares this password until
 * POST /api/auth/login replaces the check in Backend Module 1.
 */
export const PROTOTYPE_STUDENT_PASSWORD = "student123";

export function getStudentById(studentId) {
  return students.find((student) => student.id === studentId) ?? null;
}

export function getCourseById(courseId) {
  return studentCourses.find((course) => course.id === courseId) ?? null;
}

/** "0771234567" → "077 ••• 4567": enough to identify a leak, not to call the student. */
export function maskPhone(phone) {
  const digits = normalizePhone(String(phone ?? ""));
  if (digits.length < 7) return "••• ••••";
  return `${digits.slice(0, 3)} ••• ${digits.slice(-4)}`;
}

export const studentMockData = students[0];
