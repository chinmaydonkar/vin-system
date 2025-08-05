import printers from "../data/printers.json";

export default function PrinterProductGrid() {
  return (
    <section className="py-10 px-4 bg-white">
      <h2 className="text-2xl font-bold text-center text-blue-800 mb-8">
        Available Printers
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {printers.map((item, idx) => (
          <div
            key={idx}
            className="bg-gray-50 shadow-md rounded-lg p-4 hover:shadow-xl transition flex flex-col justify-between"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-contain mb-3"
              onError={(e) =>
                (e.target.src = "https://via.placeholder.com/150?text=No+Image")
              }
            />
            <h3 className="text-lg font-bold text-blue-800 text-center">
              {item.name}
            </h3>
            <p className="text-sm text-gray-500 text-center">{item.brand}</p>
            <p className="text-sm text-green-600 text-center font-medium mt-1">
              {item.stock}
            </p>
            <p className="text-sm text-center text-gray-700 mb-3">
              {item.price}
            </p>
            <a
              href="tel:+919763996082"
              className="block mt-auto bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold text-center py-2 px-4 rounded"
            >
              📞 Contact to Buy
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
