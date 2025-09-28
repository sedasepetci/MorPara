import Image from "next/image";

export function OutgoingTransactionsCard() {
  return (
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
          <h3 className="card-title">Toplam Giden İşlemler</h3>
        </div>
      </div>
      <div className="card-content">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr className="table-header">
                <th>Hesap Dövizi</th>
                <th>Adet</th>
                <th>Hacim</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>TRY</td>
                <td>-</td>
                <td>-</td>
              </tr>
              <tr>
                <td>USD</td>
                <td>-</td>
                <td>-</td>
              </tr>
              <tr>
                <td>EUR</td>
                <td>-</td>
                <td>-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
