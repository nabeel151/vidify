import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Home from "./Pages/Home"

function App() {
  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Content Area */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />
        

        {/* Main Content */}
        <main className="flex-1 p-6 bg-white">
          <Home />;
        </main>
      </div>
    </div>
  );
}

export default App;