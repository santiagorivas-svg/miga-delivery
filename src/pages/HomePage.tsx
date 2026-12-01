import React from 'react';
import { Search } from 'lucide-react';
import { useProductSearch } from '../hooks/useProductSearch';
import { useCartContext } from '../context/CartContext';
import { CardItem } from '../components/CardItem/CardItem';
import { Footer } from '../shared/Footer/Footer';

interface HomePageProps {
  setActiveTab: (tab: string) => void;
  onOpenCart: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setActiveTab, onOpenCart }) => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredProducts,
    favoriteIds,
    toggleFavorite,
  } = useProductSearch();

  const { addToCart } = useCartContext();
  const categories = ['Todos', 'Pizza', 'Hamburguesas', 'Saludable', 'Japonés', 'Postres'];

  return (
    <div className="flex-1 flex flex-col h-screen overflow-y-auto justify-between">
      <div className="p-8">
        <div className="relative max-w-md mb-6">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3" />
          <input
            type="text"
            placeholder="Buscar platos en Cali (ej: Pizza, Sushi)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 pl-10 pr-4 py-2.5 rounded-full text-xs outline-none"
          />
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gray-900 text-white'
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <CardItem
              key={product.id}
              {...product}
              isFavorite={favoriteIds.includes(product.id)}
              onToggleFavorite={() => toggleFavorite(product.id)}
              onAdd={() => {
                addToCart(product);
                onOpenCart();
              }}
            />
          ))}
        </div>
      </div>
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
};