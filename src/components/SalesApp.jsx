import {

  ShieldCheck,

} from "lucide-react";


import SaleItems from "./SaleItems";
import { CustomOnlinestoreIcon } from "./icons/CustomOnlinestoreIcon";
import { CustomePosIcon } from "./icons/CustomePosIcon";
import { CustomShopIcon } from "./icons/CustomShopIcon";
function SalesApps() {
  return (
    <div className="px-3 py- border-t border-gray-300">

      <h3 className="text-xs text-gray-500 mb-2">
        Sales Channels
      </h3>

      <ul className="space-y-1 text-sm">

        <SaleItems
          name="Online Store"
          Icon={CustomOnlinestoreIcon}
        />

        <SaleItems
          name="Point Of Sale"
          Icon={CustomePosIcon}
        />

        <SaleItems
          name="Shop"
          Icon={CustomShopIcon}
        />

      </ul>

      <h3 className="text-xs text-gray-500 mt-6 mb-2">
        Apps
      </h3>

      <ul className="space-y-2 text-sm">
        <li className="flex items-center gap-2 bg-white p-2 rounded">
          <ShieldCheck size={16} />
          Vaily
        </li>

        <li className="p-2 hover:bg-gray-200 rounded">
          Generate Video
        </li>

        <li className="p-2 hover:bg-gray-200 rounded">
          Subscription Plan
        </li>
      </ul>

    </div>
  );
}

export default SalesApps;