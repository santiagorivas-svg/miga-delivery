import React from 'react';
import { Heart } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/products';
import { useProductSearch } from '../hooks/useProductSearch';
import { useCartContext } from '../context/CartContext';
import { CardItem } from '../components/CardItem/CardItem';
import { Footer } from '../shared/Footer/Footer';

interface FavoritesPageProps {
  setActiveTab: (tab: string) => void;
  onOpenCart: () => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({ setActiveTab, onOpenCart }) => {
  const { favoriteIds, toggleFavorite } = useProductSearch();
  const { addToCart } = useCartContext();
  const favProducts = SAMPLE_PRODUCTS.filter((p) => favoriteIds.includes(p.id));

  return (
    <div className="flex-1 flex flex-col h-screen overflow-y-auto justify-between">
      <div className="p-8">
        <h1 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Heart className="text-[#e0533c] fill-[#e0533c]" /> Mis Platos Favoritos
        </h1>
        {favProducts.length === 0 ? (
          <p className="text-xs text-gray-500">Aún no tienes platos guardados en favoritos.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favProducts.map((product) => (
              <CardItem
                key={product.id}
                {...product}
                isFavorite={true}
                onToggleFavorite={() => toggleFavorite(product.id)}
                onAdd={() => {
                  addToCart(product);
                  onOpenCart();
                }}
              />
            ))}
          </div>
        )}
      </div>
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
};