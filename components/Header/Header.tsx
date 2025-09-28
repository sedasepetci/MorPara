"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./Header.module.css";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isAccountPage = pathname === "/account";
  const isLoginPage = pathname === "/login";
  const isOtpPage = pathname === "/otp";
  const isPasswordPage = pathname === "/password";
  const isNewPasswordPage = pathname === "/newpassword";
  const isRepeatPasswordPage = pathname === "/repeatpassword";

  return (
    <header className={styles.header}>
      {/* Üst Menü */}
      <div className={styles.topHeader}>
        <div className={styles.topHeaderContent}>
          {/* Sol taraf */}
          <div className={styles.leftSection}>
            <div className={styles.logo}>
              <Image
                src="/logo.svg"
                alt="MorPara Logo"
                width={85}
                height={52}
                className={styles.logoImage}
                priority
              />
            </div>
            <Link href="/dashboard" className={styles.navButton}>
              <Image
                src="/icons.svg"
                alt="Navigation Icon"
                width={16}
                height={16}
                className={styles.navIcon}
              />
              <span className={styles.navButtonText}>Anasayfa</span>
            </Link>
          </div>

          {/* Sağ taraf */}
          <div className={styles.rightSection}>
            {/* Dil Menüsü */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  className={`${styles.dropdownButton} ${styles.languageDropdownButton}`}
                  aria-label="Dil seçimi"
                >
                  <Image
                    src="/tc.svg"
                    alt="Turkish Flag"
                    width={20}
                    height={20}
                    className={styles.flagIcon}
                  />
                  <span className={styles.dropdownText}>TR</span>
                  <svg
                    className={styles.dropdownIcon}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  className={`${styles.dropdownMenu} ${styles.languageDropdownMenu}`}
                  sideOffset={5}
                  align="start"
                >
                  <DropdownMenu.Item
                    className={`${styles.dropdownItem} ${styles.languageDropdownItem}`}
                  >
                    TR
                  </DropdownMenu.Item>
                  <DropdownMenu.Item
                    className={`${styles.dropdownItem} ${styles.languageDropdownItem}`}
                  >
                    RU
                  </DropdownMenu.Item>
                  <DropdownMenu.Item
                    className={`${styles.dropdownItem} ${styles.languageDropdownItem}`}
                  >
                    EN
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            {/* Kullanıcı Menüsü */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  className={`${styles.dropdownButton} ${styles.userDropdownButton}`}
                  aria-label="Kullanıcı menüsü"
                >
                  <Image
                    src="/Avatar.svg"
                    alt="User Avatar"
                    width={24}
                    height={24}
                    className={styles.userAvatar}
                  />
                  <span
                    className={`${styles.dropdownText} ${styles.userDropdownText}`}
                  >
                    Bixcod Teknoloji
                  </span>
                  <svg
                    className={styles.dropdownIcon}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  className={`${styles.dropdownMenu} ${styles.userDropdownMenu}`}
                  sideOffset={5}
                  align="start"
                >
                  <DropdownMenu.Item className={styles.dropdownItem}>
                    <div className={styles.dropdownItemContent}>
                      <Link href="/account" className={styles.profileButton}>
                        <div className={styles.dropdownItemIcon}>
                          <Image
                            src="/profile-circle.svg"
                            alt="Profile Icon"
                            width={16}
                            height={16}
                            className={styles.navIcon}
                          />
                        </div>
                        <span>Profilim</span>
                      </Link>
                    </div>
                  </DropdownMenu.Item>
                  <DropdownMenu.Item className={styles.dropdownItem}>
                    <div className={styles.dropdownItemContent}>
                      <Link href="/login" className={styles.loginButton}>
                        Giriş Yap
                      </Link>
                    </div>
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
        </div>
      </div>

      {/* Alt Menü - Hoş geldin mesajı */}
      {!isAccountPage &&
        !isLoginPage &&
        !isOtpPage &&
        !isPasswordPage &&
        !isNewPasswordPage &&
        !isRepeatPasswordPage && (
          <div className={styles.lowerHeader}>
            <div className={styles.backgroundPattern}>
              <div className={styles.patternOverlay}></div>
            </div>
            <div className={styles.welcomeMessage}>
              <h1 className={styles.welcomeText}>Hoş Geldin, Bixcod!</h1>
            </div>
          </div>
        )}
    </header>
  );
}
