import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";
import classroom from "../assets/teacher-classroom.jpg";
import { FadeRise, Media, Meta, RevealText } from "../components/editorial";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    if (email === "admin@lessonflow.lk" && password === "admin123") {
      sessionStorage.setItem("lms-admin", "true");
      navigate("/dashboard");
      return;
    }

    setError("The email or password is incorrect.");
  }

  function fieldProps(setter) {
    return {
      className: "field mt-2",
      "aria-invalid": Boolean(error),
      "aria-describedby": error ? "login-error" : undefined,
      onChange: (event) => {
        setter(event.target.value);
        setError("");
      },
    };
  }

  return (
    <main className="stage flex min-h-svh flex-col bg-paper">
      <header className="border-b border-hairline bg-surface">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 pr-3 pl-5 sm:pr-8 sm:pl-10 lg:pr-14 lg:pl-16">
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2.5 bg-brand" />
            <span className="text-[15px] font-medium tracking-tight text-ink">LessonFlow</span>
          </span>
          <div className="flex items-center gap-4">
            <Meta className="hidden sm:block">Admin Portal</Meta>
            <Link
              to="/student"
              className="meta inline-flex min-h-11 items-center px-2 text-brand transition-colors duration-150 hover:bg-brand-soft"
            >
              Student portal →
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-[1400px] flex-1 gap-10 px-5 py-10 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-16 lg:py-16">
        <section className="flex flex-col justify-between gap-10 lg:col-span-7">
          <div>
            <Meta>Single-teacher LMS</Meta>
            <RevealText as="h1" className="display mt-6 max-w-3xl text-[clamp(2.5rem,5vw,4.75rem)]">
              Run every class from one clear workspace.
            </RevealText>
            <FadeRise delay={250}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-stone">
                Students, timetables, materials and monthly payments for Grades 6–13 in one place.
              </p>
            </FadeRise>
          </div>
          <figure className="hidden max-w-md lg:block">
            <Media src={classroom} alt="Classroom" ratio="aspect-[3/2]" delay={300} />
            <figcaption className="meta mt-3 flex justify-between">
              <span>Students · Classes · Payments · Materials</span>
              <span>3:2</span>
            </figcaption>
          </figure>
        </section>

        <FadeRise
          delay={200}
          as="section"
          className="border border-hairline border-t-2 border-t-brand bg-surface h-fit p-6 sm:p-8 lg:col-span-5 lg:self-center"
        >
          <Meta className="text-ink">Sign in</Meta>
          <h2 className="display-app mt-4">Welcome back.</h2>
          <p className="mt-2 text-sm text-stone">Sign in to manage your classes.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label htmlFor="admin-email" className="block">
              <span className="meta">Email address</span>
              <input
                id="admin-email"
                type="email"
                value={email}
                required
                autoComplete="username"
                placeholder="teacher@example.com"
                {...fieldProps(setEmail)}
              />
            </label>

            <label htmlFor="admin-password" className="block">
              <span className="meta">Password</span>
              <input
                id="admin-password"
                type="password"
                value={password}
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                {...fieldProps(setPassword)}
              />
            </label>

            {error && (
              <p
                id="login-error"
                role="alert"
                className="border-l-2 border-danger bg-danger-soft px-3.5 py-2.5 text-sm text-danger"
              >
                {error}
              </p>
            )}

            <button type="submit" className="btn w-full justify-between">
              Sign in
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>

          {/* Development only: Vite strips this block from production builds. */}
          {import.meta.env.DEV && (
            <dl className="mt-8 space-y-1.5 border-t border-dashed border-hairline pt-4">
              <Meta as="dt">Development login</Meta>
              <dd className="font-mono text-xs text-ink">admin@lessonflow.lk</dd>
              <dd className="font-mono text-xs text-ink">admin123</dd>
            </dl>
          )}
        </FadeRise>
      </div>
    </main>
  );
}
