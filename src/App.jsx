import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import GenerateVideo from "./Pages/GenerateVideo";

import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <div className="h-screen flex flex-col">
      
      <Header />

      <div className="flex flex-1">
        
        <Sidebar />

        <div className="flex flex-col flex-1 min-h-0">
          
          <main className="flex-1 overflow-y-auto p-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/generate-video" element={<GenerateVideo />} />
            </Routes>
          </main>

          <Footer />

        </div>
      </div>
    </div>
  );
}