import { BalanceCard } from "../../../components/dashboard/BalanceCard";
import { FilterCard } from "../../../components/dashboard/FilterCard";
import { IncomingTransactionsCard } from "../../../components/dashboard/IncomingTransactionsCard";
import { OutgoingTransactionsCard } from "../../../components/dashboard/OutgoingTransactionsCard";
import { TransactionsCard } from "../../../components/dashboard/TransactionsCard";

export default function Home() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <main className="dashboard-main">
          <div className="dashboard-grid">
            <BalanceCard />
            <IncomingTransactionsCard />
            <OutgoingTransactionsCard />
          </div>
          <div className="filter-container">
            <FilterCard />
          </div>
          <TransactionsCard />
        </main>
      </div>
    </div>
  );
}
