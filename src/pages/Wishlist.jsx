import { NavLink } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useWishList } from "../context/WhishListContext";

export default function Wishlist() {
  const { wish } = useWishList();

  return (
    <div className="space-y-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-500 mb-6">
          <NavLink to="/" className="cursor-pointer hover:text-[#ffd21f]">
            Ritorna al negozio
          </NavLink>
          <span className="text-zinc-300">/</span>
          <span className="text-zinc-300">Wishlist</span>
        </div>

        <h1 className="text-3xl font-bold text-start text-[#ff006e] mt-8 mb-6 drop-shadow-[0_0_8px_rgba(255,0,110,0.75)]">
          LA TUA WISHLIST
        </h1>

        {wish.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-zinc-400">
            <p className="text-xl font-bold">La tua wishlist è vuota.</p>
            <NavLink
              to="/products"
              className="rounded-xl border border-[#ff006e]/70 px-5 py-2 text-sm font-semibold text-[#ff006e] hover:bg-[#ff006e]/10 transition-all duration-300"
            >
              Scopri i prodotti
            </NavLink>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {wish.map((product) => (
              <ProductCard product={product} key={product.slug} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}