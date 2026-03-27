import Header from "./components/Header";
import DashboardContent from "./components/DashboardContent";
import { Navigate, Route, BrowserRouter, Routes } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <div
        className="min-h-screen"
        style={{ background: "#F5F0E8", fontFamily: "'Georgia', serif" }}
      >
        <Header />
        <Routes>
          <Route path="/:tabId" element={<DashboardContent />} />
          <Route
            path="/"
            element={<Navigate to="/precios-diarios" replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
