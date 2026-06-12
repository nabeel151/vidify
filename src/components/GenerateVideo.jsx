import { useEffect, useState } from "react";
import { Modal, Button } from "@heroui/react";
import { ThumbsUp, ThumbsDown, Play } from "lucide-react";

import { modalDummyData } from "../util/Modal";

export default function GenerateVideo({
  isOpen,
  setIsOpen,
  data,
}) {
  const [selectedTab, setSelectedTab] = useState("Video 5");

  const finalData = data || modalDummyData;

  const images = finalData?.images?.length
    ? finalData.images
    : finalData?.image
    ? [finalData.image]
    : [];

  useEffect(() => {
    if (isOpen) {
      setSelectedTab("Video 5");
    }
  }, [isOpen]);

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Modal.Backdrop>
        <Modal.Container>
          
          {/* ✅ FULL HEIGHT MODAL */}
          <Modal.Dialog className="w-[95vw] max-w-6xl h-[95vh] flex flex-col rounded-xl overflow-hidden">

            {/* HEADER (FIXED) */}
            <Modal.Header className="border-b shrink-0 bg-gray-200">
              <Modal.Heading>
               Product Name
              </Modal.Heading>
            </Modal.Header>

            {/* BODY (SCROLLABLE) */}
            <Modal.Body className="flex-1 overflow-y-auto p-5">

              {/* TABS */}
              <div className="flex gap-2 border-b pb-4 sticky top-0 bg-white z-10">
                {["Video 1","Video 2","Video 3","Video 4","Video 5"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm transition ${
                      selectedTab === tab
                        ? "bg-gray-100 font-medium"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {tab}

                    {tab === "Video 5" && (
                      <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                        Latest
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* TITLE */}
              <div className="flex justify-between items-center mt-5">
                <h3 className="font-semibold text-lg">
                  AI Product Videos
                </h3>
                <span className="text-gray-500 text-sm">
                  23 Jun 2024
                </span>
              </div>

              {/* VIDEO SECTION */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

                {/* VERSION 1 */}
                <div>
                  <h4 className="font-medium mb-2">Version 1</h4>

                  <div className="relative rounded-xl overflow-hidden border">
                    <img
                      src={images?.[0] || "https://via.placeholder.com/500x700"}
                      className="w-full h-105 object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/70 text-white px-3 py-1 rounded-lg flex items-center gap-2">
                      <Play size={14} />
                      <span>2:36</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button className="p-2 border rounded-lg hover:bg-gray-50">
                      <ThumbsUp size={18} />
                    </button>
                    <button className="p-2 border rounded-lg hover:bg-gray-50">
                      <ThumbsDown size={18} />
                    </button>
                  </div>
                </div>

                {/* VERSION 2 */}
                <div>
                  <h4 className="font-medium mb-2">Version 2</h4>

                  <div className="relative rounded-xl overflow-hidden border">
                    <img
                      src={images?.[1] || images?.[0] || "https://via.placeholder.com/500x700"}
                      className="w-full h-105 object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/70 text-white px-3 py-1 rounded-lg flex items-center gap-2">
                      <Play size={14} />
                      <span>2:36</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button className="p-2 border rounded-lg hover:bg-gray-50">
                      <ThumbsUp size={18} />
                    </button>
                    <button className="p-2 border rounded-lg hover:bg-gray-50">
                      <ThumbsDown size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* BOTTOM SECTION */}
              <div className="grid grid-cols-12 gap-4 border-t pt-5 mt-6">

                <div className="col-span-2">
                  <p className="text-sm font-medium mb-2">Start Image</p>
                  <img
                    src={images?.[0] || "https://via.placeholder.com/150"}
                    className="h-24 w-full object-cover rounded-lg border"
                  />
                </div>

                <div className="col-span-2">
                  <p className="text-sm font-medium mb-2">End Image</p>
                  <img
                    src={images?.[1] || images?.[0] || "https://via.placeholder.com/150"}
                    className="h-24 w-full object-cover rounded-lg border"
                  />
                </div>

                <div className="col-span-8">
                  <p className="text-sm font-medium mb-2">Video Prompt</p>
                  <textarea
                    readOnly
                    className="w-full h-24 border rounded-lg p-3 bg-gray-50 resize-none"
                    value="Read Only"
                  />
                </div>
              </div>

            </Modal.Body>

            {/* FOOTER (FIXED) */}
            <Modal.Footer className="border-t shrink-0 bg-white">
              <div className="w-full flex justify-end">
                <Button className="bg-black text-white min-w-45 h-11">
                  Generate New Video
                </Button>
              </div>
            </Modal.Footer>

          </Modal.Dialog>

        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}