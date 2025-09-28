"use client";

import Image from "next/image";

export function BalanceCard() {
  return (
    <div className="balance-card">
      <div className="card">
        <div className="card-header">
          <div className="card-header-content">
            <div className="card-icon">
              <Image
                src="/card.svg"
                alt="Card Icon"
                width={24}
                height={24}
                className="card-svg-icon"
              />
            </div>
            <h3 className="card-title">Güncel Bakiye</h3>
          </div>
        </div>
        <div className="card-content">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr className="table-header">
                  <th>
                    Hesap Numarası
                    <svg
                      className="sort-icon"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M3 4.5L6 1.5L9 4.5"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M3 7.5L6 10.5L9 7.5"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </th>
                  <th>
                    Hesap Dövizi
                    <svg
                      className="sort-icon"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M3 4.5L6 1.5L9 4.5"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M3 7.5L6 10.5L9 7.5"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </th>
                  <th>
                    Bakiye
                    <svg
                      className="sort-icon"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M3 4.5L6 1.5L9 4.5"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M3 7.5L6 10.5L9 7.5"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="account-number">
                      <span>3449</span>
                      <span className="account-sub">1</span>
                    </div>
                  </td>
                  <td>TRY</td>
                  <td className="balance-amount">₺1.000,00</td>
                </tr>
                <tr>
                  <td>
                    <div className="account-number">
                      <span>3449</span>
                      <span className="account-sub">3</span>
                    </div>
                  </td>
                  <td>USD</td>
                  <td className="balance-amount">₺1.500,00</td>
                </tr>
                <tr>
                  <td>
                    <div className="account-number">
                      <span>3449</span>
                      <span className="account-sub">5</span>
                    </div>
                  </td>
                  <td>EUR</td>
                  <td className="balance-amount">₺7.754,13</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
