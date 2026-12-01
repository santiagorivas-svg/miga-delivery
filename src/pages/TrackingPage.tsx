import React, { useState, useEffect } from 'react';
import { Bike, Clock, CheckCircle2, Send, RotateCcw } from 'lucide-react';
import { DeliveryMap } from '../components/DeliveryMap';
import { Footer } from '../shared/Footer/Footer';
import { useDeliveryTracking } from '../hooks/useDeliveryTracking';

interface TrackingPageProps {
  setActiveTab: (tab: string) => void;
}

const CHAT_STORAGE_KEY = 'miga_driver_chat_v1';

export const TrackingPage: React.FC<TrackingPageProps> = ({ setActiveTab }) => {
  const { shortestRoute, alternativeRoute, statusHistory, resetTrackingSimulation } =
    useDeliveryTracking();

  const [chatMessages, setChatMessages] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CHAT_STORAGE_KEY);
      return saved
        ? JSON.parse(saved)
        : ['Repartidor: Hola, voy en camino al restaurante en Granada a recoger tu pedido.'];
    } catch {
      return ['Repartidor: Hola, voy en camino al restaurante en Granada a recoger tu pedido.'];
    }
  });

  const [inputMsg, setInputMsg] = useState('');

  useEffect(() => {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatMessages));
  }, [chatMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    const userText = inputMsg;
    setChatMessages((prev) => [...prev, `Tú: ${userText}`]);
    setInputMsg('');

    // Respuesta automática simulada en tiempo real
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        'Repartidor: ¡Listo! Ya voy subiendo por la Calle 5ta hacia la UAO.',
      ]);
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-y-auto justify-between">
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Bike className="text-[#e0533c]" /> Rastreando Ruta de Entrega en Cali, Colombia
          </h1>
          <button
            onClick={resetTrackingSimulation}
            className="flex items-center gap-1.5 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reiniciar recorrido
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
                  • Trazado Geográfico en Tiempo Real (OpenStreetMap)
                </span>
                <h3 className="text-base font-bold text-gray-900 mt-2">
                  Trayecto Principal: Granada ➔ Calle 5ta ➔ UAO
                </h3>
              </div>

              <DeliveryMap distance={shortestRoute.distance} />
            </div>

            <div className="bg-[#0b1d16] text-emerald-100 p-6 rounded-3xl relative overflow-hidden shadow-2xl border border-emerald-900/60">
              <h3 className="font-bold text-base text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                Análisis del Algoritmo de Grafo (Dijkstra)
              </h3>

              <div className="space-y-4">
                <div className="bg-[#132c22] p-4 rounded-2xl border border-emerald-500/40 relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold tracking-wider text-emerald-300 uppercase bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-800">
                      ✓ Ruta Óptima por Calle 5ta (Más rápida)
                    </span>
                    <span className="font-bold text-amber-400 text-sm">
                      {Number(shortestRoute.distance).toFixed(1)} Km
                    </span>
                  </div>
                  <p className="text-xs text-gray-200 leading-relaxed">
                    <strong className="text-emerald-400">Puntos recorridos: </strong>
                    {shortestRoute.path.join(' ➔ ')}
                  </p>
                </div>

                <div className="bg-[#10221a] p-4 rounded-2xl border border-emerald-900/40 opacity-80">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase bg-black/30 px-2.5 py-1 rounded-full border border-gray-800">
                      Ruta Alternativa (Autopista Simón Bolívar)
                    </span>
                    <span className="font-semibold text-gray-400 text-sm">
                      {alternativeRoute.distance} Km
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    <strong className="text-gray-300">Puntos recorridos: </strong>
                    {alternativeRoute.path.join(' ➔ ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
              <h3 className="font-bold text-gray-900 text-sm mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-500" /> Historial de Estados en Vivo (Stack)
              </h3>
              <div className="space-y-3">
                {statusHistory.map((st, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{st}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 flex flex-col h-[520px] shadow-xs">
            <h3 className="font-bold text-gray-900 text-sm mb-4 border-b pb-3">
              Chat con Repartidor en Cali
            </h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl text-xs max-w-[85%] ${
                    msg.startsWith('Tú:')
                      ? 'bg-[#e0533c] text-white ml-auto'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {msg}
                </div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Ej: Te espero en la portería de la UAO..."
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="flex-1 bg-gray-100 px-4 py-2.5 rounded-full text-xs outline-none"
              />
              <button
                type="submit"
                className="bg-gray-900 text-white p-2.5 rounded-full hover:bg-gray-800 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer setActiveTab={setActiveTab} />
    </div>
  );
};