"use client";

import { useState } from "react";
import Image from "next/image";

export default function PasswordPage() {
  const [email, setEmail] = useState("info@bixcod.com");

  const handleEmailChange = (value: string) => {
    setEmail(value);
  };

  const handleContinue = () => {
    console.log("Password reset requested for:", email);
  };

  return (
    <div className="password-page">
      <div className="password-container">
        <div className="password-card">
          <h1 className="password-title">Şifre yenileme</h1>
          
          <p className="password-description">
            Şifre yenileme bağlantısını gönderebilmemiz için e-posta adresinize ihtiyacımız var.
          </p>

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
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
              />
            </div>
          </div>

          <button className="continue-button" onClick={handleContinue}>
            Devam Et
          </button>
        </div>
      </div>
    </div>
  );
}
