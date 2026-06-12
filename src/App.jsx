import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";


import Home from "./Pages/Home";
import GenerateVideo from "./Pages/GenerateVideo";
import SubcriptionPlan from "./Pages/SubcriptionPlan"

export default function App() {
  return (
    <div className="h-screen overflow-hidden flex flex-col bg-gray-100">

      {/* HEADER */}
      <div className="h-16 shrink-0 border-b bg-white">
        <Header />
      </div>

      {/* BODY */}
      <div className="flex flex-1 overflow-hidden">

        {/* SIDEBAR (NO HORIZONTAL SCROLL) */}
        <aside className="w-64 shrink-0 overflow-y-auto overflow-x-hidden border-r bg-white">
          <Sidebar />
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/generate-video" element={<GenerateVideo />} />
            <Route path="/subscription-plan" element={<SubcriptionPlan />} />
          </Routes>
        </main>

      </div>

      {/* FOOTER (ONLY PAGE FOOTER, NOT SIDEBAR) */}
      <div className="h-12 shrink-0 border-t bg-white">
        <Footer />
      </div>

    </div>
  );
}