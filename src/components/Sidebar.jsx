import MainMenu from "./Mainmanu";
import SalesApps from "./SalesApp";
import BottomMenu from "./Bottommanu";

function Sidebar() {
  return (
    <aside className="w-80 bg-gray-100 flex flex-col h-full">

      {/* Top Section */}
      <MainMenu />

      {/* Flexible Middle Section */}
      <div className="flex-1 overflow-y-auto">
        <SalesApps />
      </div>

      {/* Bottom Section - Always at Bottom */}
      <div className="mt-auto">
        <BottomMenu />
      </div>

    </aside>
  );
}

export default Sidebar;