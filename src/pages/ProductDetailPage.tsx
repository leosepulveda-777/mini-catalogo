import { useParams, useNavigate } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useFavorites } from "../hooks/useFavorites";
import type { Product } from "../types/product";

interface RouteParams extends Record<string, string> {
  id: string;
}

export function ProductDetailPage() {
  const { id } = useParams<RouteParams>();
  const navigate = useNavigate();
  const { data: product, loading, error } = useFetch<Product>(
    `https://dummyjson.com/products/${id}`
  );
  const { favorites, dispatch } = useFavorites();
  const isFav = product ? favorites.some((p) => p.id === product.id) : false;

  const toggleFav = () => {
    if (!product) return;
    dispatch(isFav ? { type: "REMOVE", payload: product.id } : { type: "ADD", payload: product });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-24 text-red-400">
        <p className="text-lg font-semibold">Producto no encontrado 😬</p>
        <p className="text-sm text-slate-400 mt-1">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-slate-400 hover:text-slate-100 mb-6 flex items-center gap-1 transition-colors"
      >
        ← Volver
      </button>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="aspect-square rounded-2xl overflow-hidden bg-slate-900">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-4">
          <span className="text-xs text-amber-400/70 uppercase tracking-widest font-medium">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-slate-100">{product.title}</h1>
          <p className="text-slate-400 leading-relaxed">{product.description}</p>
          <p className="text-4xl font-bold text-amber-400">${product.price.toFixed(2)}</p>

          <button
            onClick={toggleFav}
            className={`flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold transition-all ${
              isFav
                ? "bg-red-500/20 text-red-400 border border-red-500/40 hover:bg-red-500/30"
                : "bg-slate-800 text-slate-300 border border-slate-700 hover:border-amber-400/50 hover:text-amber-400"
            }`}
          >
            {isFav ? "❤ Quitar de favoritos" : "🤍 Añadir a favoritos"}
          </button>
        </div>
      </div>
    </div>
  );
}