

import MenuItem from "./MenuItem";

import { CustomHomeIcon } from "./icons/CustomHomeIcon";
import { CustomAnalyticalIcon } from "./icons/CustomAnalyticalIcon";
import { CustomeOrderIcon } from "./icons/CustomOrderIcon";
import { CustomContentIcon } from "./icons/CustomContentIcon";
import { CustomProductsIcon } from "./icons/CustomeProductsIcon";
import { CustomCustomerIcon } from "./icons/CustomCustomerIcon";
import { CustomFinanceIcon } from "./icons/CustomFinanceIcon";
import { CustomMarkitingIcon } from "./icons/CustomMarkitingIcon";
import { CustomDiscountIcon } from "./icons/CustomDiscountsIcon";
function MainMenu() {
   return (
      <div className="px-3 py-4">
         <ul className="space-y-0 text-sm">




            <MenuItem
               name="Home"
               Icon={CustomHomeIcon}
            />

            <MenuItem
               name="Orders"
               Icon={CustomeOrderIcon}
            />


            <MenuItem
               name="Products"
               Icon={CustomProductsIcon}
            />

            <MenuItem
               name="Customers"
               Icon={CustomCustomerIcon}
            />

            <MenuItem
               name="Content"
               Icon={CustomContentIcon}
            />

            <MenuItem
               name="Finanaces"
               Icon={CustomFinanceIcon}
            />


            <MenuItem
               name="Analytics"
               Icon={CustomAnalyticalIcon}
            />


            <MenuItem
               name="Marketing"
               Icon={CustomMarkitingIcon}
            />



            <MenuItem
               name="Discount"
               Icon={CustomDiscountIcon}
            />
         </ul>
      </div>
   );
}

export default MainMenu;