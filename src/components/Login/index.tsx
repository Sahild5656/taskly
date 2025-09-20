"use client";

import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import toast from "react-hot-toast";
import { Button } from "react-bootstrap";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie"; 

export default function Login() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const handleLoginData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();
      console.log("Login response:", data);

      if (!response.ok) {
        toast.error(data.error || "Login failed");
        return;
      }

      if (data.token) {
        Cookies.set("token", data.token, { expires: 1 });
        Cookies.set("User-data", JSON.stringify(data.user), { expires: 1 });
      }

      toast.success("Login successful!");
      router.push("/dashboard");
    } catch (error) {
      toast.error("Something went wrong. Try again.");
    }
  };

  return (
    <>
      <Head>
        <title>Login | Taskly</title>
      </Head>

      <section className="main-login">
        <div className="take__down d-flex align-items-center justify-content-center min-vh-100">
          <div className="signup-box d-flex flex-lg-row flex-column w-100">
            {/* Right panel */}
            <div className="right-panel p-4 p-md-5 w-100">
              <h3 className="fw-bold mb-4 mt-4 py-3 text-center">
                Sign in to Taskly
              </h3>

              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  className="form-control mb-3"
                  placeholder="Email Address"
                  value={loginData.email}
                  onChange={handleLoginData}
                  required
                />

                <div className="position-relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="form-control"
                    value={loginData.password}
                    onChange={handleLoginData}
                    placeholder="Password"
                    required
                  />
                  <span
                    className="position-absolute"
                    onClick={togglePasswordVisibility}
                    style={{
                      top: "50%",
                      right: "10px",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#6c757d",
                    }}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>

                <div className="text-center py-3">
                  <Button
                    type="submit"
                    className="text-white"
                    variant="light"
                    size="lg"
                    style={{ background: "#766df4" }}
                  >
                    Login
                  </Button>
                </div>

                <p className="text-center mt-2">
                  Don&apos;t have an account?{" "}
                  <Link href="/signup">Sign Up</Link>
                </p>
              </form>
            </div>

            {/* Left panel */}
            <div className="left-panel d-flex flex-column justify-content-center align-items-center text-white p-4 text-center">
              <h2 className="fw-bold mb-3">
                Welcome Back. Let’s Build Something Great.
              </h2>
              <Image
                src="/images/login-img.png"
                width={400}
                height={400}
                alt="Login Illustration"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
