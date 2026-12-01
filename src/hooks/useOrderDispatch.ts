import { useState, useEffect } from 'react';
import { Queue } from '../helpers/structures/Queue';
import { MinHeap } from '../helpers/structures/MinHeap';

export interface DriverItem {
  id: string;
  name: string;
  dist: string;
  vehicle: string;
}

export interface OrderItem {
  id: string;
  client: string;
  userEmail: string;
  items: string;
  status: string;
  total: number;
  date: string;
  driverAssigned: DriverItem | null;
}

const ORDERS_STORAGE_KEY = 'miga_orders_v1';


export const useOrderDispatch = () => {
  const [orders, setOrders] = useState<OrderItem[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  
  useEffect(() => {
    const syncOrders = () => {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) setOrders(JSON.parse(saved));
    };
    window.addEventListener('storage', syncOrders);
    return () => window.removeEventListener('storage', syncOrders);
  }, []);

  const saveOrders = (updated: OrderItem[]) => {
    setOrders(updated);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
  };

  const createOrder = (newOrder: OrderItem) => {
    
    const queue = new Queue<OrderItem>();
    orders.forEach((o) => queue.enqueue(o));
    queue.enqueue(newOrder);
    saveOrders([newOrder, ...orders]);
  };

  const dispatchNextOrder = () => {
    
    const heap = new MinHeap();
    heap.insert(0.8, { id: 'd1', name: 'Carlos Mendoza', dist: '0.8 km', vehicle: 'Moto Yamaha' });
    heap.insert(1.5, { id: 'd2', name: 'Sofía Ramírez', dist: '1.5 km', vehicle: 'Bicicleta Eléctrica' });

    const closestDriver = heap.extractMin()?.data || {
      id: 'd1',
      name: 'Carlos Mendoza',
      dist: '0.8 km',
      vehicle: 'Moto Yamaha',
    };

    const nextIndex = [...orders].reverse().findIndex((o) => o.status === 'En cocina');
    if (nextIndex === -1) return;

    const realIndex = orders.length - 1 - nextIndex;
    const updated = [...orders];
    updated[realIndex] = {
      ...updated[realIndex],
      status: 'En camino',
      driverAssigned: closestDriver,
    };
    saveOrders(updated);
  };

  return { orders, createOrder, dispatchNextOrder };
};