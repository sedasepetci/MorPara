"use client";

export function FilterCard() {
  return (
    <div className="filter-card">
      <div className="filter-row">
        {/* Yön Dropdown */}
        <div className="filter-item">
          <label className="filter-label">Yön</label>
          <select className="filter-dropdown">
            <option value="">Seçiniz</option>
          </select>
        </div>

        {/* Dikey Bölücü */}
        <div className="filter-divider"></div>

        {/* Periyod Dropdown */}
        <div className="filter-item">
          <label className="filter-label">Periyod</label>
          <select className="filter-dropdown">
            <option value="">Seçiniz</option>
          </select>
        </div>

        {/* Dikey Bölücü */}
        <div className="filter-divider"></div>

        {/* Başlangıç Tarihi */}
        <div className="filter-item">
          <label className="filter-label">Başlangıç Tarihi</label>
          <input type="text" className="filter-input" placeholder="Giriniz" />
        </div>

        {/* Bitiş Tarihi */}
        <div className="filter-item">
          <label className="filter-label">Bitiş Tarihi</label>
          <input type="text" className="filter-input" placeholder="Giriniz" />
        </div>

        {/* Dikey Bölücü */}
        <div className="filter-divider"></div>

        {/* Alt Tutar Aralığı */}
        <div className="filter-item">
          <label className="filter-label">Alt Tutar Aralığı</label>
          <input type="text" className="filter-input" placeholder="Giriniz" />
        </div>

        {/* Üst Tutar Aralığı */}
        <div className="filter-item">
          <label className="filter-label">Üst Tutar Aralığı</label>
          <input type="text" className="filter-input" placeholder="Giriniz" />
        </div>

        {/* Dikey Bölücü */}
        <div className="filter-divider"></div>

        {/* Arama */}
        <div className="filter-item">
          <div className="search-container">
            <svg
              className="search-icon"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M7.5 13.5C10.8137 13.5 13.5 10.8137 13.5 7.5C13.5 4.18629 10.8137 1.5 7.5 1.5C4.18629 1.5 1.5 4.18629 1.5 7.5C1.5 10.8137 4.18629 13.5 7.5 13.5Z"
                stroke="#9CA3AF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 12.5L14.5 14.5"
                stroke="#9CA3AF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Arama yapınız"
            />
          </div>
        </div>

        {/* Dikey Bölücü */}
        <div className="filter-divider"></div>

        {/* Ref. No/Kurum Ref. No */}
        <div className="filter-item">
          <input
            type="text"
            className="filter-input"
            placeholder="Ref. No/Kurum Ref. No"
          />
        </div>
      </div>
    </div>
  );
}
