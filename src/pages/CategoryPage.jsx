// import { useParams } from "react-router-dom";
// import productsData from "../data/products.json";
// import LaptopProductGrid from "../components/LaptopProductGrid";

// export default function CategoryPage() {
//   const { category } = useParams();
//   const products = productsData[category] || [];

//   if (category === "laptops") {
//     return <LaptopProductGrid />;
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold capitalize mb-4">{category}</h2>

//       {products.length > 0 ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {/* You can create a generic <ProductCard /> later */}
//           {products.map((product, index) => (
//             <div
//               key={index}
//               className="bg-white shadow-md rounded p-4 text-center"
//             >
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-40 object-contain mb-2"
//               />
//               <h3 className="font-semibold text-lg">{product.name}</h3>
//               <p className="text-gray-600 text-sm">{product.brand}</p>
//               <p className="text-green-700 font-medium mt-1">{product.stock}</p>
//               <p className="text-gray-700 text-sm">{product.price}</p>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p className="text-gray-600">No products available in this category.</p>
//       )}
//     </div>
//   );
// }

import { useParams } from "react-router-dom";
import LaptopProductGrid from "../components/LaptopProductGrid";
import DesktopProductGrid from "../components/DesktopProductGrid";
import PrinterProductGrid from "../components/PrinterProductGrid";
import CCTVProductGrid from "../components/CCTVProductGrid";
import Accessories from "../components/Accessories";

export default function CategoryPage() {
  const { category } = useParams();

  if (category === "laptops") return <LaptopProductGrid />;
  if (category === "desktops") return <DesktopProductGrid />;
  if (category === "printers") return <PrinterProductGrid />;
  if (category === "cctv") return <CCTVProductGrid />;
  if (category === "accessories") return <Accessories />;

  return (
    <div className="p-6 text-center text-gray-600">
      <h2 className="text-2xl font-bold mb-4 capitalize">{category}</h2>
      <p>Products for {category} will be listed soon.</p>
    </div>
  );
}
