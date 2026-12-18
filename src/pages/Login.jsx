import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router";
import AuthSplit from "../components/AuthSplit";
import { FormAlert, IconInput, PasswordInput } from "../components/AuthFields";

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

  return (
    <AuthSplit
      panelTitle="Run every class from one clear workspace."
      panelBody="Students, timetables, materials and monthly payments for Grades 6–13 in one place."
      panelPoints={["Grade groups and student records", "Zoom links, tutes and papers", "Monthly payment tracking"]}
      panelFooter="Teacher workspace · Admin portal"
      topBar={
        <>
          <span className="text-sm font-medium text-stone">Admin portal</span>
          <Link
            to="/student"
            className="-mr-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-brand transition-colors duration-150 hover:bg-brand-soft"
          >
            Student portal
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </>
      }
    >
      <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">Welcome back</h1>
      <p className="mt-2 text-sm text-stone">Sign in to manage your classes.</p>

      {/* Development only: Vite strips this block from production builds. */}
      {import.meta.env.DEV && (
        <dl className="mt-6 rounded-lg border border-dashed border-hairline-strong bg-paper px-3.5 py-2.5 text-xs text-stone">
          <dt className="font-medium">Development login</dt>
          <dd className="mt-1 font-mono text-ink">admin@lessonflow.lk · admin123</dd>
        </dl>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <IconInput
          id="admin-email"
          label="Email address"
          icon={Mail}
          type="email"
          required
          autoComplete="username"
          placeholder="teacher@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
          }}
        />
        <PasswordInput
          id="admin-password"
          label="Password"
          required
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setError("");
          }}
        />

        {error && <FormAlert id="login-error">{error}</FormAlert>}

        <button type="submit" className="btn w-full">
          Sign in
        </button>
      </form>
    </AuthSplit>
  );
}
