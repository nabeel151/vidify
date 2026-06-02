import { Settings } from "lucide-react";

function BottomMenu() {
  return (
    <div className="p-3 border-t border-gray-300">
      <button className="flex items-center gap-2 text-sm hover:bg-gray-200 w-full p-2 rounded">
        <Settings size={16} />
        Settings
      </button>
    </div>
  );
}

export default BottomMenu;