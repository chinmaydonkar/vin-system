export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded mb-3"
      />
      <h3 className="text-lg font-bold">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.specs}</p>
      <p className="text-blue-700 font-semibold mt-2">{product.price}</p>
      <p className="mt-2 text-sm">📞 +919763996082</p>
      <p className="text-sm">📧 email@example.com</p>
    </div>
  );
}
