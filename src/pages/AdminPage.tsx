import React from 'react';
import { useOrderDispatch } from '../hooks/useOrderDispatch';
import { formatCOP } from '../helpers/formatters';
import { Footer } from '../shared/Footer/Footer';
import { ShieldCheck, Bike, Clock } from 'lucide-react';

interface AdminPageProps {
  setActiveTab: (tab: string) => void;
}


export const AdminPage: React.FC<AdminPageProps> = ({ setActiveTab }) => {
  const { orders, dispatchNextOrder } = useOrderDispatch();

  return (
    <div className="flex-1 flex flex-col h-screen overflow-y-auto justify-between">
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="text-[#e0533c]" /> Panel de Despacho (Queue & MinHeap)
          </h1>
          <button
            onClick={dispatchNextOrder}
            className="bg-gray-900 text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-800 cursor-pointer flex items-center gap-2"
          >
            <Bike className="w-4 h-4" /> Despachar Siguiente Pedido (FIFO + MinHeap)
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4">
          {orders.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-8">No hay pedidos registrados aún.</p>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div>
                  <span className="text-xs font-bold text-gray-900">{order.id} - {order.client}</span>
                  <p className="text-xs text-gray-600">{order.items}</p>
                  {order.driverAssigned && (
                    <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                      Repartidor asignado (MinHeap): {order.driverAssigned.name} ({order.driverAssigned.dist})
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold block">{formatCOP(order.total)}</span>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold inline-flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" /> {order.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
};