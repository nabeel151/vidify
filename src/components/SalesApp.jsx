import {

  ShieldCheck,

} from "lucide-react";


import SaleItems from "./SaleItems";
import { CustomOnlinestoreIcon } from "./icons/CustomOnlinestoreIcon";
import { CustomePosIcon } from "./icons/CustomePosIcon";
import { CustomShopIcon } from "./icons/CustomShopIcon";
import { Link } from "react-router-dom";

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
          Vidify
        </li>



        <li className="p-2 hover:bg-gray-200 rounded">
          <Link to="/generate-video" className="block w-full">
            Generate Video
          </Link>
        </li>

        <li className="p-2 hover:bg-gray-200 rounded">
         <Link to="/subscription-plan" className="block w-full">
            Subscription Plan
          </Link>
        </li>
      </ul>

    </div>
  );
}

export default SalesApps;