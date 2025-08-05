// import { Link } from "react-router-dom";
// import categories from "../data/categories.json";
// import { FaLaptop, FaDesktop, FaPrint, FaCamera, FaPlug } from "react-icons/fa";
// import LaptopProductGrid from "../components/LaptopProductGrid";

// const iconMap = {
//   laptops: FaLaptop,
//   desktops: FaDesktop,
//   printers: FaPrint,
//   cctv: FaCamera,
//   accessories: FaPlug,
// };

// export default function CategoryGrid() {
//   return (
//     <section className="bg-gray-50 py-12 px-4">
//       <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-800 mb-10 animate-pulse">
//         ✨ Bajaj Finserve availble on products ✨
//       </h2>

//       <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-10">
//         {categories.map((cat) => {
//           const Icon = iconMap[cat.name];
//           return (
//             <Link
//               key={cat.name}
//               to={`/products/${cat.name}`}
//               className="w-36 md:w-48 text-center group transition-transform hover:scale-105"
//             >
//               <div className="bg-white rounded-full shadow-lg w-36 h-36 md:w-44 md:h-44 mx-auto flex flex-col items-center justify-center">
//                 <img
//                   src={cat.image}
//                   alt={cat.label}
//                   className="w-16 h-16 object-contain mb-2"
//                   onError={(e) =>
//                     (e.target.src =
//                       "https://via.placeholder.com/80?text=No+Image")
//                   }
//                 />
//                 <Icon className="text-blue-700 text-xl md:text-2xl" />
//               </div>
//               <div className="mt-3 text-base md:text-lg font-semibold text-gray-800 group-hover:text-blue-600">
//                 {cat.label}
//               </div>
//             </Link>
//           );
//         })}
//       </div>
//     </section>
//   );
// }


import { Link } from "react-router-dom";
import categories from "../data/categories.json";
import { FaLaptop, FaDesktop, FaPrint, FaCamera, FaPlug } from "react-icons/fa";
import LaptopProductGrid from "../components/LaptopProductGrid";

const iconMap = {
  laptops: FaLaptop,
  desktops: FaDesktop,
  printers: FaPrint,
  cctv: FaCamera,
  accessories: FaPlug,
};

export default function CategoryGrid() {
  return (
    <section className="bg-gray-50 py-12 px-4">
      {/* Scrolling and flashing banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg mb-10 py-3">
        <div className="animate-scroll whitespace-nowrap">
          <h2 className="text-2xl md:text-3xl font-bold text-white animate-flash inline-block">
            ✨ Bajaj Finserve available on products ✨ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            ✨ Bajaj Finserve available on products ✨ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            ✨ Bajaj Finserve available on products ✨
          </h2>
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-10">
        {categories.map((cat) => {
          const Icon = iconMap[cat.name];
          return (
            <Link
              key={cat.name}
              to={`/products/${cat.name}`}
              className="w-36 md:w-48 text-center group transition-transform hover:scale-105"
            >
              <div className="bg-white rounded-full shadow-lg w-36 h-36 md:w-44 md:h-44 mx-auto flex flex-col items-center justify-center">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-16 h-16 object-contain mb-2"
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/80?text=No+Image")
                  }
                />
                <Icon className="text-blue-700 text-xl md:text-2xl" />
              </div>
              <div className="mt-3 text-base md:text-lg font-semibold text-gray-800 group-hover:text-blue-600">
                {cat.label}
              </div>
            </Link>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        @keyframes flash {
          0%, 50%, 100% {
            opacity: 1;
          }
          25%, 75% {
            opacity: 0.3;
          }
        }

        .animate-scroll {
          animation: scroll 15s linear infinite;
        }

        .animate-flash {
          animation: flash 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}