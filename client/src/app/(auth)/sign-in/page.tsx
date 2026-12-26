"use client";

import { ThemeToggle } from "@/components/shared/navbar/theme-toggle";
import { validateEmail } from "@/lib/auth-validation";
import { loginUser } from "@/services/auth.service";
import { motion } from 'framer-motion';
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FiArrowRight, FiCheck, FiCopy, FiEye, FiEyeOff, FiZap } from "react-icons/fi";
import { toast } from "react-toastify";
import { loginUserAction } from "./action";

export function SignInPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const router = useRouter();

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard');
    } catch {
      toast.error('Failed to copy');
    }
  };

  const validate = () => {
    let valid = true;

    const emailErr = validateEmail(formData.email);
    if (emailErr) {
      setErrors({ ...errors, email: emailErr });
      valid = false;
    }
    if (!formData.password) {
      setErrors({ ...errors, password: "Password is required." });
      valid = false;
    }

    return valid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    const loginData = {
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
    };

    try {
      const login = await loginUserAction(loginData);
      if (login.success) {
        router.push('/');
        toast.success('Login successfull');
      }
    }
    catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
      else {
        toast.error('Something went wrong, please try again');
      }
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center sm:p-4 lg:h-screen lg:overflow-hidden lg:p-6">
      <div className="grid w-full max-w-[1200px] overflow-hidden border-black/10 dark:border-white/10 sm:rounded-3xl sm:border lg:h-[760px] lg:max-h-[calc(100vh-3rem)] lg:grid-cols-2">
        <aside className="relative hidden overflow-hidden lg:block">
          <Image
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
            fill
            priority
            sizes="50vw"
            className="object-cover"
            alt="Business handshake"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/85 via-slate-950/80 to-slate-950/95" />
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex h-full flex-col justify-center gap-6 p-10 text-white xl:p-14"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
              <FiZap className="h-4 w-4" /> Welcome back
            </span>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl">
              Pick up your job search <span className="bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">right where you left off</span>
            </h1>
            <p className="max-w-md text-base leading-relaxed text-white/70">
              Check your application progress, upcoming interviews, and follow-ups in one place.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
                <FiCheck className="h-3 w-3" /> Track applications
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
                <FiCheck className="h-3 w-3" /> Upcoming interviews
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
                <FiCheck className="h-3 w-3" /> Smart reminders
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-2xl font-bold text-white">7+</p>
                <p className="text-xs text-white/60">Tools in one place</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">100%</p>
                <p className="text-xs text-white/60">Private workspace</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-xs text-white/60">Access anywhere</p>
              </div>
            </div>
          </motion.div>
        </aside>
        <section className="flex flex-col lg:overflow-y-auto">
          <div className="flex items-center justify-between px-6 pt-6 sm:px-8">
            <a href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                C
              </div>
              <span>
                Career
                <span className="text-indigo-600 dark:text-indigo-400">Flow</span>
              </span>
            </a>
            <ThemeToggle />
          </div>
          <div className="flex flex-1 items-center justify-center px-6 py-6 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-md"
            >
              <form noValidate onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                  Sign in to continue managing your job search.
                </p>
                <div className="mt-4 rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800/50 dark:bg-neutral-900/50">
                  <div className="flex items-start gap-3">
                    <FiCheck className="mt-0.5 h-5 w-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        Try the demo
                      </p>
                      <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        To test the application, sign in with these demo credentials:
                      </p>
                      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-neutral-700 dark:text-neutral-300 font-medium w-16">Email:</span>
                          <span className="text-neutral-900 dark:text-neutral-100">demo@gmail.com</span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard('demo@gmail.com')}
                            className="p-1 rounded hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                            title="Copy email"
                            aria-label="Copy email"
                          >
                            <FiCopy className="h-3.5 w-3.5 text-neutral-500 dark:text-neutral-400" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-neutral-700 dark:text-neutral-300 font-medium w-16">Password:</span>
                          <span className="text-neutral-900 dark:text-neutral-100">Demo.1234</span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard('Demo.1234')}
                            className="p-1 rounded hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                            title="Copy password"
                            aria-label="Copy password"
                          >
                            <FiCopy className="h-3.5 w-3.5 text-neutral-500 dark:text-neutral-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {serverError && (
                  <div role="alert" className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
                    {serverError}
                  </div>
                )}

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="current-password"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-black/10 bg-transparent px-4 py-2.5 text-sm shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10"
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby="email-error"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="email-error">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="mb-0 text-sm font-medium">
                    Password
                  </label>
                  <a
                    href="/forgotpassword"
                    className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Forgot password?
                  </a>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-black/10 bg-transparent px-4 py-2.5 text-sm shadow-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-white/10 pr-11"
                    aria-invalid={errors.password ? "true" : "false"}
                    aria-describedby="password-error"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 cursor-pointer"
                  >
                    {showPassword ? <FiEye className="h-4 w-4" /> : <FiEyeOff className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400" id="password-error">
                    {errors.password}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  <FiArrowRight className="h-4 w-4" /> Sign in
                </button>

                <div className="flex items-center gap-3 my-4">
                  <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
                  <span className="text-xs uppercase text-neutral-500">or</span>
                  <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
                </div>

                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 py-2.5 text-sm font-medium transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5 cursor-pointer"
                >
                  <FcGoogle className="h-5 w-5" /> Continue with Google
                </button>
                {/* TODO: implement Google sign in later */}

                <p className="mt-5 text-center text-sm text-neutral-600 dark:text-neutral-400">
                  Don't have an account? <a href="/sign-up" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">Sign up</a>
                </p>
              </form>
            </motion.div>
          </div>
        </section>
      </div>
    </main >
  );
}

export default SignInPage;
