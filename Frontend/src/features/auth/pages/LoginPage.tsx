import { useState, type FormEvent } from "react";
import { Alert } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { routePaths } from "@/app/router/routePaths";
import { FormError } from "@/components/common/FormError";
import { useAuth } from "@/hooks/useAuth";
import { validateEmail } from "@/utils/validation";

interface LoginFormState {
  email: string;
  password: string;
}

interface NavigationState {
  from?: {
    pathname?: string;
  };
}

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formState, setFormState] = useState<LoginFormState>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Partial<LoginFormState>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const emailError = validateEmail(formState.email);
    const passwordError = formState.password ? null : "Password is required.";

    if (emailError || passwordError) {
      setErrors({
        email: emailError ?? undefined,
        password: passwordError ?? undefined,
      });
      return;
    }

    setErrors({});
    setSubmitError("");
    setIsSubmitting(true);

    try {
      await login({
        email: formState.email,
        password: formState.password,
      });

      const state = location.state as NavigationState | null;
      const redirectTo = state?.from?.pathname ?? routePaths.dashboard;
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div className="text-center mb-4">
        <h1 className="h3 fw-bold mb-2">Welcome Back</h1>
        <p className="text-muted mb-0">Sign in to continue.</p>
      </div>

      {submitError ? <Alert variant="danger">{submitError}</Alert> : null}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            value={formState.email}
            onChange={(event) =>
              setFormState((state) => ({ ...state, email: event.target.value }))
            }
            placeholder="name@company.com"
          />
          <FormError message={errors.email} />
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            className={`form-control ${errors.password ? "is-invalid" : ""}`}
            value={formState.password}
            onChange={(event) =>
              setFormState((state) => ({
                ...state,
                password: event.target.value,
              }))
            }
            placeholder="Enter your password"
          />
          <FormError message={errors.password} />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="text-center mt-4">
        <span className="text-muted">Don&apos;t have an account? </span>
        <Link to={routePaths.signup}>Create one</Link>
      </div>
    </>
  );
}
