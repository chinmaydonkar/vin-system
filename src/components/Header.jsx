import { Link } from "react-router-dom";
import { FaHome, FaPhone, FaLaptopCode } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-blue-700 text-white px-6 py-4 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <FaLaptopCode className="text-2xl" />
          <span className="text-xl md:text-2xl font-bold tracking-wide">
            VIN SYSTEM
          </span>
        </Link>

        <nav className="flex gap-4 items-center">
          <Link
            to="/"
            className="flex items-center gap-2 hover:text-blue-300 transition"
          >
            <FaHome />
            <span className="hidden sm:inline">Home</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <FaPhone className="text-lg" />
          <a
            href="tel:+919763996082"
            className="text-sm sm:text-base hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded"
          >
            +91-9763996082
          </a>
        </div>
      </div>
    </header>
  );
}
