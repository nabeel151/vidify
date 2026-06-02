import MainMenu from "./Mainmanu";
import SalesApps from "./SalesApp";
import BottomMenu from "./Bottommanu";


function Sidebar() {
    return (
        <aside className="w-64 h-screen bg-gray-100 flex flex-col">

            {/* Top Section */}
            <MainMenu
                
            />

            {/* Middle Section */}
            <div className="h-screen flex flex-col overflow-hidden">
                <SalesApps />
            </div>

            {/* spacing between components */}
            <div className="mt-6">


                {/* Bottom Section */}
                <BottomMenu />
            </div>




        </aside>
    );
}

export default Sidebar;