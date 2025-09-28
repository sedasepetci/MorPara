"use client";

import Image from "next/image";
import { useState } from "react";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [formData, setFormData] = useState({
    name: "Bixcod Teknoloji",
    email: "info@bixcod.com",
    phone: "+90 (555) 000-0000",
    language: "Türkçe",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    // Save logic here
    console.log("Changes saved:", formData);
  };

  const handleCancel = () => {
    // Reset form logic here
    console.log("Changes cancelled");
  };

  return (
    <div className="account-page">
      <div className="account-container">
        {/* Sidebar */}
        <div className="account-sidebar">
          <div className="sidebar-nav">
            <button
              className={`sidebar-nav-item ${
                activeTab === "profile" ? "active" : ""
              }`}
              onClick={() => setActiveTab("profile")}
            >
              <Image
                src="/Profile1.svg"
                alt="Profile Icon"
                width={16}
                height={16}
                className="sidebar-nav-icon"
              />
              <span>Profil Bilgileri</span>
            </button>
            <button
              className={`sidebar-nav-item ${
                activeTab === "password" ? "active" : ""
              }`}
              onClick={() => setActiveTab("password")}
            >
              <Image
                src="/lock-line.svg"
                alt="Lock Icon"
                width={16}
                height={16}
                className="sidebar-nav-icon"
              />
              <span>Şifre Güncelleme</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="account-main">
          <div className="account-card">
            {activeTab === "profile" && (
              <div className="profile-form">
                {/* Profile Photo */}
                <div className="form-section">
                  <div className="profile-photo-section">
                    <div className="profile-photo-info">
                      <div className="photo-header">
                        <Image
                          src="/Profile-photo.svg"
                          alt="Profile Icon"
                          width={16}
                          height={16}
                          className="photo-header-icon"
                        />
                        <h3 className="photo-title">Profil Fotoğrafı</h3>
                      </div>
                      <p className="photo-info-text">
                        En az 400x400px, PNG veya JPEG
                      </p>
                      <button className="upload-button">Yükle</button>
                    </div>
                    <div className="profile-photo-placeholder">
                      <Image
                        src="/Avatar.svg"
                        alt="Profile Photo"
                        width={80}
                        height={80}
                        className="profile-photo"
                      />
                    </div>
                  </div>
                </div>

                {/* Name */}
                <div className="form-section">
                  <label className="form-label">Ad Soyad</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                </div>

                {/* Email */}
                <div className="form-section">
                  <label className="form-label">E-Mail Adresi</label>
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
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="form-section">
                  <label className="form-label">Telefon Numarası</label>
                  <div className="input-with-icon">
                    <Image
                      src="/tc.svg"
                      alt="Turkish Flag"
                      width={16}
                      height={16}
                      className="input-icon"
                    />
                    <input
                      type="tel"
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                    />
                  </div>
                </div>

                {/* Language */}
                <div className="form-section">
                  <label className="form-label">Dil Tercihi</label>
                  <div className="input-with-icon">
                    <Image
                      src="/tc.svg"
                      alt="Turkish Flag"
                      width={16}
                      height={16}
                      className="input-icon"
                    />
                    <select
                      className="form-input"
                      value={formData.language}
                      onChange={(e) =>
                        handleInputChange("language", e.target.value)
                      }
                    >
                      <option value="Türkçe">Türkçe</option>
                      <option value="English">English</option>
                      <option value="Русский">Русский</option>
                    </select>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="form-actions">
                  <button className="cancel-button" onClick={handleCancel}>
                    Vazgeç
                  </button>
                  <button className="save-button" onClick={handleSave}>
                    Değişiklikleri Kaydet
                  </button>
                </div>
              </div>
            )}

            {activeTab === "password" && (
              <div className="password-form">
                <div className="form-section">
                  <label className="form-label">Şu Anki Şifre</label>
                  <div className="input-with-icon">
                    <Image
                      src="/lock-line.svg"
                      alt="Lock Icon"
                      width={16}
                      height={16}
                      className="input-icon"
                    />
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Mevcut şifrenizi girin"
                    />
                    <button className="password-toggle">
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

                <div className="form-section">
                  <label className="form-label">Yeni Şifre *</label>
                  <div className="input-with-icon">
                    <Image
                      src="/lock-line.svg"
                      alt="Lock Icon"
                      width={16}
                      height={16}
                      className="input-icon"
                    />
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Yeni şifrenizi girin"
                    />
                    <button className="password-toggle">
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

                <div className="form-section">
                  <label className="form-label">Yeni Şifre Tekrarı *</label>
                  <div className="input-with-icon">
                    <Image
                      src="/lock-line.svg"
                      alt="Lock Icon"
                      width={16}
                      height={16}
                      className="input-icon"
                    />
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Yeni şifrenizi tekrar girin"
                    />
                    <button className="password-toggle">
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

                <div className="password-info">
                  <Image
                    src="/info-icon.svg"
                    alt="Info Icon"
                    width={16}
                    height={16}
                    className="info-icon"
                  />
                  <span className="info-text">
                    Rakam ve özel karakter kullanmak şifreyi güçlendirir.
                  </span>
                </div>

                <div className="form-actions">
                  <button className="cancel-button" onClick={handleCancel}>
                    Vazgeç
                  </button>
                  <button className="save-button" onClick={handleSave}>
                    Değişiklikleri Kaydet
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
