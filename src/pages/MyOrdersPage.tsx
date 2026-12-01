import React from 'react';
import { Package } from 'lucide-react';
import { useOrderDispatch } from '../hooks/useOrderDispatch';
import { useAuthContext } from '../context/AuthContext';
import { formatCOP } from '../helpers/formatters';
import { Footer } from '../shared/Footer/Footer';

interface MyOrdersPageProps {
  setActiveTab: (tab: string) => void;
}

/**
 * GUÍA PARA DILAN: Vista de historial de pedidos del cliente con botón a Tracking
 */
export const MyOrdersPage: React.FC<MyOrdersPageProps> = ({ setActiveTab }) => {
  const { orders } = useOrderDispatch();
  const { user } = useAuthContext();

  const myOrders = user?.role === 'admin' ? orders : orders.filter((o) => o.userEmail === user?.email);

  return (
    <div className="flex-1 flex flex-col h-screen overflow-y-auto justify-between">
      <div className="p-8">
        <h1 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Package className="text-[#e0533c]" /> Mis Pedidos
        </h1>
        {myOrders.length === 0 ? (
          <p className="text-xs text-gray-500">No has realizado pedidos todavía.</p>
        ) : (
          <div className="space-y-4">
            {myOrders.map((order) => (
              <div key={order.id} className="bg-white p-5 rounded-3xl border border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900">Pedido {order.id} • {order.date}</span>
                  <p className="text-xs text-gray-600 mt-1">{order.items}</p>
                  <p className="text-xs font-bold text-gray-900 mt-2">{formatCOP(order.total)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">
                    {order.status}
                  </span>
                  <button
                    onClick={() => setActiveTab('tracking')}
                    className="bg-[#e0533c] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#c8432d] cursor-pointer"
                  >
                    Rastrear en mapa →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
};