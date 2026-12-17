import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import classroom from "../assets/teacher-classroom.jpg";
import { FadeRise, Media, Meta, RevealText } from "../components/editorial";
import { YEAR } from "@/lib/format";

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

    setError("Use the temporary email and password shown below.");
  }

  return (
    <main className="flex min-h-svh flex-col bg-background px-5 sm:px-10 lg:px-16">
      <FadeRise as="header" className="flex items-baseline justify-between border-b border-foreground pt-6 pb-3">
        <span className="text-[15px] font-medium tracking-tight">LessonFlow</span>
        <Meta>Admin — 01 / {YEAR}</Meta>
      </FadeRise>

      <div className="grid flex-1 gap-16 py-16 md:py-24 lg:grid-cols-12 lg:gap-6">
        <section className="flex flex-col justify-between gap-16 lg:col-span-7">
          <div>
            <Meta>Single-teacher LMS</Meta>
            <RevealText as="h1" className="display mt-8 max-w-4xl text-5xl sm:text-7xl xl:text-8xl">
              Run every class from one clear workspace.
            </RevealText>
          </div>
          <figure className="hidden max-w-md lg:block">
            <Media src={classroom} alt="Classroom" ratio="aspect-[3/2]" delay={300} />
            <figcaption className="meta mt-3 flex justify-between">
              <span>Students · Classes · Payments · Materials</span>
              <span>3:2</span>
            </figcaption>
          </figure>
        </section>

        <FadeRise delay={300} as="section" className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <div className="border-t border-foreground pt-4">
            <Meta className="text-foreground">Sign in</Meta>
          </div>
          <h2 className="display mt-8 text-4xl">Welcome back.</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Sign in using the temporary administrator details.
          </p>

          <form onSubmit={handleSubmit} className="mt-12 space-y-8">
            <label htmlFor="admin-email" className="block">
              <span className="meta">Email address</span>
              <input
                id="admin-email"
                type="email"
                value={email}
                required
                autoComplete="username"
                placeholder="teacher@example.com"
                className="field mt-2 text-lg"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "login-error" : undefined}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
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
                className="field mt-2 text-lg"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "login-error" : undefined}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
              />
            </label>

            {error && (
              <p id="login-error" role="alert" className="border-l border-destructive pl-4 text-sm text-destructive">
                {error}
              </p>
            )}

            <button type="submit" className="btn w-full justify-between">
              Sign in
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </form>

          <dl className="mt-12 space-y-2 border-t border-dashed border-border pt-4">
            <Meta as="dt">Development login</Meta>
            <dd className="meta text-foreground normal-case tracking-normal">admin@lessonflow.lk</dd>
            <dd className="meta text-foreground normal-case tracking-normal">admin123</dd>
          </dl>
        </FadeRise>
      </div>
    </main>
  );
}
