"use client";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Modal({ isOpen, onClose }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">İşlem Detayı</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="modal-vertical-list">
            <div className="modal-list-item">
              <div className="modal-list-label">İşlem ID</div>
              <div className="modal-list-value">TX-38293</div>
            </div>
            <div className="modal-list-item">
              <div className="modal-list-label">Kullanıcı Adı</div>
              <div className="modal-list-value">Ahmet Yılmaz</div>
            </div>
            <div className="modal-list-item">
              <div className="modal-list-label">Tarih</div>
              <div className="modal-list-value">2025-06-19 13:45:22</div>
            </div>
            <div className="modal-list-item">
              <div className="modal-list-label">Tutar</div>
              <div className="modal-list-value">₺1.000,00</div>
            </div>
            <div className="modal-list-item">
              <div className="modal-list-label">İşlem Durumu</div>
              <div className="modal-list-value">Tamamlandı</div>
            </div>
            <div className="modal-list-item">
              <div className="modal-list-label">Kaynak</div>
              <div className="modal-list-value">Havale</div>
            </div>
            <div className="modal-list-item">
              <div className="modal-list-label">İşlem Kanalı</div>
              <div className="modal-list-value">Mobil Uygulama</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
