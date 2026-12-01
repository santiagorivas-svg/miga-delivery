import { useState, useMemo, useEffect } from 'react';
import { Graph } from '../helpers/structures/Graph';
import { Stack } from '../helpers/structures/Stack';

const TRACKING_HISTORY_KEY = 'miga_tracking_stack_v1';

const INITIAL_STEPS = [
  'Pedido recibido en sistema',
  'En preparación en cocina (Sede Granada)',
  'Asignado a repartidor cercano',
  'En camino por Calle 5ta hacia UAO',
];

export const useDeliveryTracking = () => {
  // 1. Grafo de rutas de Cali
  const routeGraph = useMemo(() => {
    const g = new Graph();
    g.addEdge('Sede Granada', 'Av. 6ta (Zona Rosa)', 2.1);
    g.addEdge('Av. 6ta (Zona Rosa)', 'Calle 5ta (Estación MIO San Bosco)', 3.2);
    g.addEdge('Calle 5ta (Estación MIO San Bosco)', 'Av. Cañasgordas (Valle del Lili)', 5.8);
    g.addEdge('Av. Cañasgordas (Valle del Lili)', 'Universidad Autónoma de Occidente (UAO)', 1.8);

    g.addEdge('Sede Granada', 'Autopista Simón Bolívar', 5.5);
    g.addEdge('Autopista Simón Bolívar', 'Ciudad 2000 / El Caney', 5.2);
    g.addEdge('Ciudad 2000 / El Caney', 'Universidad Autónoma de Occidente (UAO)', 3.5);
    return g;
  }, []);

  const shortestRoute = useMemo(
    () => routeGraph.getShortestPath('Sede Granada', 'Universidad Autónoma de Occidente (UAO)'),
    [routeGraph]
  );

  const alternativeRoute = {
    path: [
      'Sede Granada',
      'Autopista Simón Bolívar',
      'Ciudad 2000 / El Caney',
      'Universidad Autónoma de Occidente (UAO)',
    ],
    distance: 14.2,
  };

  // 2. Stack de historial con persistencia en localStorage
  const [statusHistory, setStatusHistory] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(TRACKING_HISTORY_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    const stack = new Stack<string>();
    stack.push(INITIAL_STEPS[0]);
    return stack.getItems();
  });

  // Simulación de avance en tiempo real cada 8 segundos
  useEffect(() => {
    localStorage.setItem(TRACKING_HISTORY_KEY, JSON.stringify(statusHistory));

    if (statusHistory.length >= INITIAL_STEPS.length) return;

    const timer = setInterval(() => {
      setStatusHistory((prev) => {
        if (prev.length >= INITIAL_STEPS.length) {
          clearInterval(timer);
          return prev;
        }
        const stack = new Stack<string>();
        prev.forEach((item) => stack.push(item));
        stack.push(INITIAL_STEPS[prev.length]);
        return stack.getItems();
      });
    }, 8000);

    return () => clearInterval(timer);
  }, [statusHistory]);

  const resetTrackingSimulation = () => {
    const stack = new Stack<string>();
    stack.push(INITIAL_STEPS[0]);
    setStatusHistory(stack.getItems());
  };

  return {
    shortestRoute,
    alternativeRoute,
    statusHistory,
    resetTrackingSimulation,
  };
};