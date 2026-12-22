
import { useState } from "react";
import { BrowserHistory } from "../exercises/browserHistory/browserHistory";
import { PageVisit } from "../exercises/browserHistory/PageVisit";

const BrowserHistoryPage = () => {
  const [history] = useState(() => new BrowserHistory());
  const [currentPage, setCurrentPage] = useState<PageVisit | null>(null);

  const handleVisit = () => {
    const newUrl = `Page ${Math.floor(Math.random() * 100)}`;
    setCurrentPage(history.visit(newUrl));
  };

  const handlegoback = () => {
    setCurrentPage(history.goPrev());
  };
  const handlegonext = () => {
    setCurrentPage(history.goNext());
  };

  return (
    <div style={{ padding: 40, fontFamily: "system-ui, sans-serif" }}>
      <h2>Custom Browser History</h2>
      <p>
        Current Page: <strong>{currentPage ? currentPage.Url : "No Page Yet"}</strong>
      </p>
      {currentPage && (
        <p style={{ fontSize: 12, color: "#666" }}>
          Visited at: {currentPage.VisitAt.toLocaleTimeString()}
        </p>
      )}
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button onClick={handleVisit}>Visit New Page</button>
        <button onClick={handlegoback} disabled={!history.ToGoPrev}>
          Back
        </button>
        <button onClick={handlegonext} disabled={!history.ToGoNext}>
          Forward
        </button>
      </div>
    </div>
  );
};

export default BrowserHistoryPage;
