import { useEffect, useState } from "react";
import { Modal, Button } from "@heroui/react";

//  import dummy data
import { modalDummyData } from "../util/Modal";

export default function VideoModal({ isOpen, setIsOpen, data }) {
  const [selectedImage, setSelectedImage] = useState(null);

  //  fallback logic (real data OR dummy data)
  const finalData = data || modalDummyData;

  // normalize images safely
  const images = finalData?.images?.length
    ? finalData.images
    : finalData?.image
    ? [finalData.image]
    : [];

  // reset selected image when modal opens or data changes
  useEffect(() => {
    if (isOpen) {
      setSelectedImage(images?.[0] || null);
    }
  }, [isOpen, finalData]);

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="w-[95vw] sm:w-[90vw] md:w-[80vw] lg:w-[70vw] max-w-5xl h-[90vh] overflow-y-auto rounded-xl">

            {/* HEADER */}
            <Modal.Header>
              <Modal.Heading>
                {finalData?.title || "Make AI Video"}
              </Modal.Heading>
            </Modal.Header>

            <Modal.Body>

              {/* SELECT PRODUCT IMAGES */}
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">
                  Select Product Images
                </p>

                <div className="flex gap-3 overflow-x-auto pb-2">
                  {images.map((img, i) => (
                    <div
                      key={i}
                      onClick={() => setSelectedImage(img)}
                      className={`relative cursor-pointer border-2 rounded-lg transition ${
                        selectedImage === img
                          ? "border-blue-500"
                          : "border-transparent"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`product-${i}`}
                        className="w-20 h-20 object-cover rounded-lg"
                      />

                      {selectedImage === img && (
                        <div className="absolute top-1 right-1 bg-black text-white text-xs px-1 rounded">
                          ✓
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* START IMAGE */}
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">
                  Select Start Image
                </p>

                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt="selected-start"
                    className="w-full h-60 object-cover rounded-lg border"
                  />
                ) : (
                  <div className="w-full h-60 border-2 border-dashed rounded-lg flex items-center justify-center text-gray-400">
                    No image selected
                  </div>
                )}
              </div>

              {/* END IMAGE */}
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">
                  Select End Image (Optional)
                </p>

                <div className="w-full h-40 border-2 border-dashed rounded-lg flex items-center justify-center text-gray-400">
                  No image selected
                </div>
              </div>

              {/* PROMPT */}
              <div>
                <p className="text-sm font-medium mb-2">
                  Video Prompt (Optional)
                </p>

                <textarea
                  placeholder="Share your vision in a few clear words"
                  className="w-full border rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                  rows={3}
                />
              </div>

            </Modal.Body>

            {/* FOOTER */}
            <Modal.Footer className="flex justify-between">
              <Button variant="light" onPress={() => setIsOpen(false)}>
                Cancel
              </Button>

              <Button className="bg-blue-600 text-white">
                Generate AI Video
              </Button>
            </Modal.Footer>

          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}