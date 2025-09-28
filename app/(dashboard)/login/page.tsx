"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "info@bixcod.com",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLogin = () => {
    console.log("Login attempt:", formData);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Panel - Purple Background */}
        <div className="login-left-panel">
          <div className="left-panel-content">
            <h1 className="login-title">Sisteme Giriş Yap</h1>
            <p className="login-subtitle">
              Hoş geldiniz, sisteme giriş yapmak için bilgileri doldurunuz.
            </p>
          </div>
          <div className="background-pattern">
            <Image
              src="/Rectangle1.svg"
              alt="Background Pattern"
              width={400}
              height={400}
              className="pattern-image"
            />
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="login-right-panel">
          <div className="login-form">
            <div className="form-section">
              <label className="form-label">E-Mail Adresi *</label>
              <div className="input-with-icon">
                <Image
                  src="/envelope-icon.svg"
                  alt="Email Icon"
                  width={16}
                  height={16}
                  className="input-icon"
                />
                <input
                  type="email"
                  className="form-input"
                  placeholder="info@bixcod.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                />
              </div>
            </div>

            <div className="form-section">
              <label className="form-label">Şifre *</label>
              <div className="input-with-icon">
                <Image
                  src="/lock-line.svg"
                  alt="Lock Icon"
                  width={16}
                  height={16}
                  className="input-icon"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  placeholder="Şifrenizi girin"
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={togglePasswordVisibility}
                >
                  <Image
                    src="/eye-icon.svg"
                    alt="Toggle Password"
                    width={16}
                    height={16}
                    className="toggle-icon"
                  />
                </button>
              </div>
            </div>

            <div className="forgot-password">
              <Link href="/forgot-password" className="forgot-link">
                Şifreni mi unuttun?
              </Link>
            </div>

            <button className="login-button" onClick={handleLogin}>
              Giriş Yap
            </button>

            <div className="register-section">
              <span className="register-text">Hesabınız yok mu? </span>
              <Link href="/register" className="register-link">
                Kayıt Olun
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
