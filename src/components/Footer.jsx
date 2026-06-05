import ImageFooter from "../assets/icons/image 12.svg";

export default function Footer() {
    return (
        <footer className="h-10 bg-white-100 flex items-center justify-between px-4 text-sm text-gray-600">

          <div className="flex items-center justify-center">
  <img
    src={ImageFooter}
    alt="Vidify"
    className="w-15 h-15 object-contain"
  />
</div>

            <div>
                Copyright © 2025 | Storeware | Version 12.0.0 |
            </div>

        </footer>
    );
}