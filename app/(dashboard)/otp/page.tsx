"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function OtpPage() {
  const [otp, setOtp] = useState(["2", "2", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      // Move to previous input on backspace if current is empty
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join("");
    console.log("Verifying OTP:", code);
  };

  const handleCancel = () => {
    console.log("Cancelled");
  };

  const handleResend = () => {
    console.log("Resending OTP");
  };

  return (
    <div className="otp-page">
      <div className="otp-container">
        <div className="otp-card">
          <h1 className="otp-title">Doğrulama Kodunu Girin</h1>
          
          <div className="otp-instruction">
            <span>Kodu e-postana gönderdik </span>
            <Link href="mailto:info@bixcod.com" className="email-link">
              info@bixcod.com
            </Link>
          </div>

          <div className="otp-input-container">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                className="otp-input"
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                maxLength={1}
                inputMode="numeric"
                pattern="[0-9]*"
              />
            ))}
          </div>

          <div className="resend-section">
            <span className="resend-text">Kodunuzu almadınız mı? </span>
            <button onClick={handleResend} className="resend-link">
              tekrar göndermek için tıklayın
            </button>
          </div>

          <div className="otp-actions">
            <button className="cancel-button" onClick={handleCancel}>
              İptal
            </button>
            <button className="verify-button" onClick={handleVerify}>
              Doğrula
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
