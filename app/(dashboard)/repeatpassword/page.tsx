"use client";

import Image from "next/image";
import { useState } from "react";

export default function RepeatPasswordPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handlePasswordChange = (value: string) => {
    setPassword(value);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSaveAndLogin = () => {
    console.log("Password saved and login:", password);
  };

  return (
    <div className="repeatpassword-page">
      <div className="repeatpassword-container">
        <div className="repeatpassword-card">
          <h1 className="repeatpassword-title">Şifre belirleyin</h1>

          <p className="repeatpassword-description">
            info@bixcod.com adresine bağlı hesabınızın şifresi güncellenecektir.
          </p>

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
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
              />
              <button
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

          <button className="save-login-button" onClick={handleSaveAndLogin}>
            Kaydet & Giriş Yap
          </button>
        </div>
      </div>
    </div>
  );
}
