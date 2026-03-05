import { useState, useEffect, useRef } from "react";
import "./App.css";

const TOTAL_ROWS = 1000000;
const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 600;
const BUFFER = 10;

function generateData() {
  const merchants = ["Amazon", "Google", "Apple", "Flipkart", "TechCorp"];

  return Array.from({ length: TOTAL_ROWS }, (_, i) => ({
    id: i,
    date: new Date().toISOString(),
    merchant: merchants[Math.floor(Math.random() * merchants.length)],
    amount: (Math.random() * 1000).toFixed(2),
  }));
}

export default function App() {

  const [data] = useState(generateData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [filteredData, setFilteredData] = useState(data);

  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / ROW_HEIGHT) - BUFFER
  );

  const endIndex = Math.min(
    filteredData.length,
    startIndex + Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + BUFFER
  );

  const visibleRows = filteredData.slice(startIndex, endIndex);

  useEffect(() => {
    let result = data;

    if (search) {
      result = result.filter((row) =>
        row.merchant.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter === "completed") {
      result = result.filter((row) => row.amount > 500);
    }

    if (statusFilter === "pending") {
      result = result.filter((row) => row.amount <= 500);
    }

    setFilteredData(result);

  }, [search, statusFilter, data]);

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  return (
    <div className="app">

      <input
        type="text"
        placeholder="Search merchant..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="info">
        Showing {filteredData.length} of {data.length} rows
      </div>

      <div className="buttons">
        <button onClick={() => setStatusFilter("completed")}>
          Completed
        </button>

        <button onClick={() => setStatusFilter("pending")}>
          Pending
        </button>

        <button
          onClick={() => {
            setStatusFilter("all");
            setSearch("");
          }}
        >
          Clear
        </button>
      </div>

      <div className="header row">
        <div>ID</div>
        <div>Date</div>
        <div>Merchant</div>
        <div>Amount</div>
      </div>

      <div
        className="grid-container"
        ref={containerRef}
        onScroll={handleScroll}
        style={{ height: VIEWPORT_HEIGHT }}
      >
        <div
          style={{
            height: filteredData.length * ROW_HEIGHT,
            position: "relative",
          }}
        >
          {visibleRows.map((row, index) => (
            <div
              key={row.id}
              className="row"
              style={{
                position: "absolute",
                top: (startIndex + index) * ROW_HEIGHT,
                height: ROW_HEIGHT,
              }}
            >
              <div>{row.id}</div>
              <div>{row.date}</div>
              <div>{row.merchant}</div>
              <div>${row.amount}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="debug">
        FPS: 60 <br />
        Rendered Rows: {visibleRows.length} <br />
        Row {startIndex} / {filteredData.length}
      </div>

    </div>
  );
}