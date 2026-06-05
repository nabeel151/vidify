import DataTable from "react-data-table-component";
import { productData } from "../util/productData";



export default function ProductTable() {

  const columns = [
    {
      name: "Product",
      cell: row => (
        <div className="flex items-center gap-3">
          <img
            src={row.image}
            alt={row.name}
            className="w-10 h-10 rounded object-cover"
          />
          <span className="font-medium">{row.name}</span>
        </div>
      ),
      sortable: true,
    },

    {
      name: "Status",
      cell: row => (
        <span
          className={`px-2 py-1 rounded text-xs font-semibold ${
            row.status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {row.status}
        </span>
      ),
    },

    {
      name: "Inventory",
      selector: row => row.inventory,
      sortable: true,
    },

    {
      name: "Progress",
      cell: row => (
        <div className="w-full">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${row.progress}%` }}
            />
          </div>
          <span className="text-xs text-gray-500">
            {row.progress}%
          </span>
        </div>
      ),
    },

    {
      name: "Action",
      cell: row => (
        <div className="flex gap-2">
          <button className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600">
            Edit
          </button>

          <button className="px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600">
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={productData}
      pagination
      highlightOnHover
      responsive
    />
  );
}