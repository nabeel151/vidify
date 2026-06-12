import { useState, useEffect } from "react";
import { ProductData, VideoData } from "../util/productData";
import { Tooltip } from "@heroui/react";

import {
  Eye,
  RefreshCw,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import VideoModal from "./VideoModal";
import GenerateVideo from "./GenerateVideo";

export default function ProductTable() {
  const [activeTab, setActiveTab] = useState("generate");
  const [currentPage, setCurrentPage] = useState(1);

  const [openVideoModal, setOpenVideoModal] = useState(false);
  const [openGenerateModal, setOpenGenerateModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});

  const itemsPerPage = 6;

  const data = activeTab === "generate" ? ProductData : VideoData;

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const currentItems = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleView = (item) => {
    setSelectedItem(item);
    setOpenVideoModal(true);
  };

  const handleGenerate = (item) => {
    setSelectedItem(item);
    setOpenGenerateModal(true);
  };
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">

      {/* MODAL */}
      <VideoModal
        isOpen={openVideoModal}
        setIsOpen={setOpenVideoModal}
        data={selectedItem}
      />

      <GenerateVideo
        isOpen={openGenerateModal}
        setIsOpen={setOpenGenerateModal}
        data={selectedItem}
      />

      {/* HEADER */}
      <div className="flex justify-between items-center px-5 py-3 bg-gray-50 border-b">

        {/* TABS */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("generate")}
            className={`px-4 py-2 text-sm rounded-md border ${activeTab === "generate"
                ? "bg-white text-blue-600 font-semibold shadow"
                : "hover:bg-gray-100"
              }`}
          >
            Generate AI Videos
          </button>

          <button
            onClick={() => setActiveTab("view")}
            className={`px-4 py-2 text-sm rounded-md border ${activeTab === "view"
                ? "bg-white text-blue-600 font-semibold shadow"
                : "hover:bg-gray-100"
              }`}
          >
            View AI Videos
          </button>
        </div>

        {/* SEARCH */}
        <div className="flex items-center gap-2">
          <div className="flex items-center border rounded-md px-2 bg-white">
            <Search size={16} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              className="px-2 py-1 text-sm outline-none"
            />
          </div>

          <button className="p-2 border rounded-md hover:bg-gray-100">
            <SlidersHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">

          <thead className="bg-gray-100 text-gray-600 text-left">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Images</th>
              <th className="p-4">Status</th>
              <th className="p-4">Inventory</th>
              <th className="p-4">Progress</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentItems.map((item) => {
              const isProcessing = item.progress === "In Progress";
              const isNotGenerated = item.progress === "Not Generated";

              return (
                <tr
                  key={item.id}
                  className="border-t hover:bg-gray-50 transition"
                >

                  {/* PRODUCT */}
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={item.image || ""}
                      className="w-10 h-10 rounded object-cover"
                      alt={item.name}
                    />
                    <span className="font-medium">{item.name}</span>
                  </td>

                  <td className="p-4">{item.images}</td>

                  <td className="p-4">
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4 text-gray-600">
                    {item.inventory}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${item.progress === "Completed"
                          ? "bg-green-100 text-green-900"
                          : item.progress === "In Progress"
                            ? "bg-blue-100 text-blue-900"
                            : item.progress === "Waiting"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-gray-100 text-gray-600"
                        }`}
                    >
                      {item.progress}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="p-4">
                    <div className="flex justify-center gap-2">

                      {/* VIEW */}
                      <Tooltip content="View Video">
                        <button
                          onClick={() => handleView(item)}
                          disabled={isProcessing || isNotGenerated}
                          className={`p-2 rounded hover:bg-gray-100 ${isProcessing || isNotGenerated
                              ? "opacity-40 cursor-not-allowed"
                              : ""
                            }`}
                        >
                          <Eye size={18} />
                        </button>
                      </Tooltip>

                      {/* REFRESH */}
                      <Tooltip content="Regenerate">
                        <button
                          onClick={() => handleGenerate(item)}
                          disabled={isProcessing}
                          className={`p-2 rounded hover:bg-gray-100 ${isProcessing
                              ? "opacity-40 cursor-not-allowed"
                              : ""
                            }`}
                        >
                          <RefreshCw size={18} />
                        </button>
                      </Tooltip>

                    </div>
                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-3 py-4 border-t">

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-40"
        >
          ‹
        </button>

        <span className="text-sm">
          {currentPage} / {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-40"
        >
          ›
        </button>

      </div>

    </div>
  );
}