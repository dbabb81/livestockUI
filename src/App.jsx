import { Routes, Route } from "react-router-dom";
import LivestockCard from "./components/LivestockCard";
import LivestockTable from "./components/LivestockTable";
import LivestockDetail from "./components/LivestockDetail";
import livestock from "./data/livestock";
import "./index.css";

export default function App() {
  return (
    <div className="container">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>Livestock Auction Dashboard</h1>

              <section className="card-grid">
                {livestock.slice(0, 3).map(cow => (
                  <LivestockCard key={cow.id} cow={cow} />
                ))}
              </section>

              <LivestockTable data={livestock} />
            </>
          }
        />
        <Route path="/livestock/:id" element={<LivestockDetail />} />
      </Routes>
    </div>
  );
}
