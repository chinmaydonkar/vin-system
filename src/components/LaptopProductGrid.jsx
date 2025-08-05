import laptops from "../data/laptops.json";
import { Link } from "react-router-dom";

export default function LaptopProductGrid() {
  return (
    <section className="py-10 px-4 bg-white">
      {/* Flashing Finance Message */}
      <div className="bg-yellow-100 text-yellow-800 border border-yellow-400 py-3 px-6 rounded text-center mb-8 animate-pulse font-semibold">
        💰 All laptops available with finance assistance! Contact us for
        details.
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {laptops.map((item, idx) => (
          <Link
            to={`/products/laptops/${idx}`} // Placeholder link for detail page
            key={item.name}
            className="bg-gray-50 shadow-md rounded-lg p-4 hover:shadow-xl transition flex flex-col justify-between"
          >
            <div>
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 object-contain mb-4"
                onError={(e) =>
                  (e.target.src =
                    "https://via.placeholder.com/150?text=No+Image")
                }
              />
              <h3 className="text-lg font-bold text-blue-800 text-center">
                {item.name}
              </h3>
              <p className="text-sm text-gray-500 text-center">{item.brand}</p>
              <p className="text-sm text-center text-green-600 font-medium mt-1">
                {item.stock}
              </p>
              <p className="text-sm text-center text-gray-700 mb-3">
                {item.price}
              </p>
            </div>
            <a
              href="tel:+919763996082"
              className="block mt-auto bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold text-center py-2 px-4 rounded"
              onClick={(e) => e.stopPropagation()} // prevents <Link> from hijacking
            >
              📞 Contact to Buy
            </a>
          </Link>
        ))}
      </div>
    </section>
  );
}
