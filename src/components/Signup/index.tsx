import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import toast from "react-hot-toast";
import { Button } from "react-bootstrap";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
  const togglePasswordVisibilityConfirm = () =>
    setShowPasswordConfirm((prev) => !prev);

  const [signupData, setSignupData] = useState({
    fName: "",
    lName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSignup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSignupData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (signupData.password !== signupData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      console.log("--->frontend try", signupData);
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: `${signupData.fName} ${signupData.lName}`,
          email: signupData.email,
          password: signupData.password,
        }),
      });
      console.log("---from backend data----");
      const data = await response.json();
      console.log("---from backend", data);
      if (!response.ok) {
        toast.error(data.error || "Signup failed");
        return;
      }

      toast.success("Account created successfully!");
      router.push("/login");
    } catch (error) {
      toast.error("Something went wrong. Try again.");
    }
  };

  return (
    <>
      <Head>
        <title>Sign Up | Taskly</title>
      </Head>

      <section className="main-login">
        <div className="take__down d-flex align-items-center justify-content-center min-vh-100">
          <div
            className="signup-box d-flex flex-lg-row flex-column w-100"
            style={{
              maxWidth: "1000px",
              boxShadow: "0 0 15px rgba(0,0,0,0.1)",
              background: "#fff",
            }}
          >
            <div className="left-panel d-flex flex-column justify-content-center align-items-center text-white p-4 text-center">
              <h2 className="fw-bold mb-3">
                Start Building Beautiful Landing Pages in Minutes.
              </h2>
              <Image
                src="/images/login-img.png"
                width={400}
                height={400}
                alt="Signup Illustration"
              />
            </div>

            <div className="right-panel p-4 p-md-5 w-100">
              <h3 className="fw-bold mb-4 mt-3">Create Account</h3>
              <form onSubmit={handleSubmit}>
                <div className="d-flex gap-3">
                  <input
                    type="text"
                    className="form-control mb-3 w-50"
                    placeholder="First Name"
                    name="fName"
                    value={signupData.fName}
                    onChange={handleSignup}
                    required
                  />
                  <input
                    type="text"
                    className="form-control mb-3 w-50"
                    placeholder="Last Name"
                    name="lName"
                    value={signupData.lName}
                    onChange={handleSignup}
                    required
                  />
                </div>

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Email Address"
                  name="email"
                  value={signupData.email}
                  onChange={handleSignup}
                  required
                />

                <div className="position-relative mb-3">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Password"
                    name="password"
                    value={signupData.password}
                    onChange={handleSignup}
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

                <div className="position-relative mb-3">
                  <input
                    type={showPasswordConfirm ? "text" : "password"}
                    className="form-control"
                    placeholder="Confirm Password"
                    name="confirmPassword"
                    value={signupData.confirmPassword}
                    onChange={handleSignup}
                    required
                  />
                  <span
                    className="position-absolute"
                    onClick={togglePasswordVisibilityConfirm}
                    style={{
                      top: "50%",
                      right: "10px",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#6c757d",
                    }}
                  >
                    {showPasswordConfirm ? <FaEyeSlash /> : <FaEye />}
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
                    Signup
                  </Button>
                </div>

                <p className="text-center mt-2">
                  Already have an account? <Link href="/login"> Sign in</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
