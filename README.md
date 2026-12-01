# 🥖 Miga Delivery — Plataforma Inteligente de Domicilios en Cali

Aplicación web modular desarrollada en **React 19 + TypeScript + Vite** que optimiza el flujo completo de pedidos gastronómicos, búsqueda predictiva, despacho por prioridad de cercanía y rastreo en tiempo real mediante **Estructuras de Datos Avanzadas**.

🎨 **Prototipo UI/UX en Figma:** [Ver diseño en Figma](https://www.figma.com/make/15ANV2s7aTOQuPHhPvSygB/Aplicaci%C3%B3n-de-comida-a-domicilio--Community-?t=WCaPrctlZxIPJ98N-0&fullscreen=1)

---

## 👥 Equipo de Desarrollo

* **Santiago** — Arquitectura modular, enrutamiento (`routes/`), contexto de autenticación/persistencia y motor de rastreo con **Grafo + Dijkstra + Stack** (`TrackingPage`, `useDeliveryTracking`).
* **Alejandro** — Catálogo interactivo, filtrado por categorías, persistencia de favoritos y motor de autocompletado con **Árbol Trie** (`HomePage`, `FavoritesPage`, `useProductSearch`).
* **Dilan** — Panel administrativo, sincronización en tiempo real, despacho FIFO con **Cola (Queue)**, asignación de repartidor óptimo con **MinHeap** y documentación técnica (`AdminPage`, `MyOrdersPage`, `useOrderDispatch`).

---

## 🏗️ Arquitectura Modular del Proyecto

```text
miga-delivery/
├── docs/
│   └── DOCUMENTO_TECNICO.md       # Análisis formal de estructuras de datos y Big-O
├── src/
│   ├── components/                # Componentes UI reutilizables (CardItem, CartDrawer, Sidebar, etc.)
│   ├── context/                   # Estado global persistente (AuthContext, CartContext)
│   ├── data/                      # Catálogo estructurado y nodos geográficos de Cali
│   ├── helpers/
│   │   ├── structures/            # Implementación pura de Trie, Graph, MinHeap, Queue y Stack
│   │   └── formatters.ts          # Formateo de moneda COP
│   ├── hooks/                     # Lógica desacoplada (useProductSearch, useOrderDispatch, useDeliveryTracking)
│   ├── pages/                     # Vistas principales (Home, Favorites, MyOrders, Tracking, Admin)
│   ├── routes/                    # Enrutamiento protegido por roles (AppRoutes, UserRoutes, AdminRoutes)
│   └── shared/                    # Elementos transversales (Footer, AuthModal)
└── README.md