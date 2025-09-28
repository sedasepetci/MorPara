"use client";

import Image from "next/image";
import { useState } from "react";
import { Modal } from "../Modal/Modal";

export function TransactionsCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="transactions-card">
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
            <h3 className="card-title">İşlemler</h3>
          </div>
          <div className="export-button">
            <Image
              src="/log-in-02.svg"
              alt="Export"
              width={16}
              height={16}
              className="export-icon"
            />
            <span>Excel, PDF, CSV</span>
          </div>
        </div>
        <div className="card-content">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr className="table-header">
                  <th>
                    Hesap No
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
                    İşlem Tarihi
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
                    İşlem Saati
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
                    Referans No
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
                    Kurum Ref. No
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
                    İşlem Yönü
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
                    İşlem Adı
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
                    Gönderen Ülke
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
                    Alıcı Ülke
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
                    Gönderen Kurum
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
                <tr className="clickable-row" onClick={openModal}>
                  <td>3449</td>
                  <td>01.01.2025</td>
                  <td>00:15:01</td>
                  <td>29000825568</td>
                  <td>1015681215</td>
                  <td>
                    <div className="transaction-direction outgoing">
                      <Image
                        src="/money-send.svg"
                        alt="Money Send"
                        width={16}
                        height={16}
                        className="direction-icon"
                      />
                      Giden
                    </div>
                  </td>
                  <td>EFT GÖNDERİM</td>
                  <td>Türkiye</td>
                  <td>Türkiye</td>
                  <td>Türkiye</td>
                </tr>
                <tr className="clickable-row" onClick={openModal}>
                  <td>3449</td>
                  <td>01.01.2025</td>
                  <td>00:15:01</td>
                  <td>29000825568</td>
                  <td>652685656</td>
                  <td>
                    <div className="transaction-direction outgoing">
                      <Image
                        src="/money-send.svg"
                        alt="Money Send"
                        width={16}
                        height={16}
                        className="direction-icon"
                      />
                      Giden
                    </div>
                  </td>
                  <td>EFT GÖNDERİM</td>
                  <td>Türkiye</td>
                  <td>Türkiye</td>
                  <td>Türkiye</td>
                </tr>
                <tr className="clickable-row" onClick={openModal}>
                  <td>3449</td>
                  <td>01.01.2025</td>
                  <td>00:20:00</td>
                  <td>29000825568</td>
                  <td>203251245</td>
                  <td>
                    <div className="transaction-direction outgoing">
                      <Image
                        src="/money-send.svg"
                        alt="Money Send"
                        width={16}
                        height={16}
                        className="direction-icon"
                      />
                      Giden
                    </div>
                  </td>
                  <td>EFT GÖNDERİM</td>
                  <td>Türkiye</td>
                  <td>Türkiye</td>
                  <td>Türkiye</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
