import React, { useState } from "react";
import "./LoginPage.css";

export default function LoginPage() {
  const [step, setStep] = useState(1); // 1 = login, 2 = otp
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    otp: "",
  });
  const [generatedOtp, setGeneratedOtp] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Step 1: Handle Login
  const handleLogin = (e) => {
    e.preventDefault();

    if (formData.email && formData.password) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);

      alert(`OTP sent to ${formData.email}: ${otp}`);
      setStep(2);
    } else {
      alert("Invalid Email or Password");
    }
  };

  // Step 2: Handle OTP
  const handleOtpVerify = (e) => {
    e.preventDefault();
    if (formData.otp === generatedOtp) {
      alert("Login Successful! Account opened.");
      console.log("User Logged In:", formData.email);
    } else {
      alert("Invalid OTP. Try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {step === 1 ? (
          <>
            <h2>AI Bank Loan Login</h2>
            <form onSubmit={handleLogin}>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button type="submit" className="login-btn">
                Login
              </button>
            </form>
          </>
        ) : (
          <>
            <h2>Enter OTP</h2>
            <form onSubmit={handleOtpVerify}>
              <input
                type="text"
                name="otp"
                placeholder="Enter 6-digit OTP"
                value={formData.otp}
                onChange={handleChange}
                required
              />
              <button type="submit" className="login-btn">
                Verify OTP
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
