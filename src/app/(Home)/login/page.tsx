"use client";

import Link from "next/link";
import { IconMail, IconShield, IconEyeOff, IconEye } from "@tabler/icons-react";
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useRouter } from "next/navigation";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    try {
      const res = axios.post("/api/auth/login", {
        email: formData.email,
        password: formData.password,
      });
      toast.promise(res, {
        loading: "Logging in...",
        success: (data) => {
          router.push(data.data.route);
          return "Logged in successfully!";
        },
        error: (err) => {
          console.log(err);
          return "An error occurred. Please try again.";
        },
      });
    } catch (error) {
      console.log(error);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-primary/10 via-secondary/10 to-accent/10 p-4">
      <div className="w-full max-w-md bg-base-100 shadow-xl px-10 py-8 rounded-lg">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <IconShield size={48} className="text-primary" />
          </div>
          <h2 className="text-3xl font-bold">Welcome Back</h2>
          <p className="text-base-content/70">
            Login to your PhishGuard account
          </p>
        </div>
        <div className="space-y-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Email <span className="text-error">*</span>
            </legend>
            <label className="w-full input input-primary">
              <IconMail size={20} className="opacity-70" />
              <input
                type="email"
                name="email"
                placeholder="email@example.com"
                className="grow join-item"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </label>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="legend font-bold">
              Password <span className="text-error">*</span>
            </legend>
            <div className="join">
              <input
                type={isPasswordVisible ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                className="input input-bordered join-item w-full"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
              <button
                className="btn btn-square join-item"
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                type="button"
              >
                {isPasswordVisible ? <IconEyeOff /> : <IconEye />}
              </button>
            </div>
          </fieldset>
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              Remember Me
            </label>
            <a href="#" className="text-sm text-primary hover:underline">
              Forgot Password?
            </a>
          </div>
          <button
            className="btn btn-primary w-full"
            onClick={handleSubmit}
            disabled={!formData.email || !formData.password}
          >
            Login
          </button>
        </div>
        <div className="divider">OR</div>
        <div className="text-center">
          <p className="text-sm">
            Don't have an account?{" "}
            <Link href="/signup" className="link link-primary font-semibold">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
