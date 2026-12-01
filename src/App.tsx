import React, { useState } from 'react';
import { Plus, Minus, Trash2, CheckCircle2, ShoppingBag, X } from 'lucide-react';
import { AuthProvider, useAuthContext } from './context/AuthContext';
import { CartProvider, useCartContext } from './context/CartContext';
import { Menu } from './shared/Menu/Menu';
import { AppRoutes } from './routes/AppRoutes';
import { formatCOP } from './helpers/formatters';
import { useOrderDispatch } from './hooks/useOrderDispatch';

function MainApp() {
  const [activeTab, setActiveTab] = useState('discover');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Modal Auth
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authPass, setAuthPass] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');

  const { user, login, register, showAuthModal, setShowAuthModal, isAuthenticated } =
    useAuthContext();
  const { cart, updateQuantity, removeFromCart, total, clearCart } = useCartContext();
  const { createOrder } = useOrderDispatch();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      setAuthError('Debes iniciar sesión para completar la compra.');
      setShowAuthModal(true);
      return;
    }

    if (cart.length > 0) {
      createOrder({
        id: `#${Math.floor(100 + Math.random() * 900)}`,
        client: user?.name || 'Usuario Miga',
        userEmail: user?.email || '',
        items: cart.map((i) => `${i.quantity}x ${i.title}`).join(', '),
        status: 'En cocina',
        total,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        driverAssigned: null,
      });

      clearCart();
      setIsCartOpen(false);
      setShowSuccessModal(true);
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (isRegisterMode) {
      if (!authName || !authEmail || !authPass) return setAuthError('Completa todos los campos');
      const ok = register(authName, authEmail, authPass);
      if (!ok) setAuthError('El correo ya se encuentra registrado');
    } else {
      const ok = login(authEmail, authPass);
      if (!ok) setAuthError('Credenciales incorrectas');
    }
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex h-screen bg-[#faf9f6] font-sans relative overflow-hidden">
      <Menu activeTab={activeTab} setActiveTab={setActiveTab} />

      <AppRoutes
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {user?.role !== 'admin' && (
        <>
          {!isCartOpen && isAuthenticated && (
            <button
              onClick={() => setIsCartOpen(true)}
              className="fixed bottom-6 right-6 bg-[#e0533c] text-white p-4 rounded-full shadow-2xl flex items-center gap-2 z-40 hover:bg-[#c8432d] cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="font-bold text-xs">{totalCartCount}</span>
            </button>
          )}

          {isCartOpen && (
            <aside className="w-80 bg-white border-l border-gray-100 p-6 flex flex-col justify-between h-screen sticky top-0 z-30">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      TU PEDIDO
                    </span>
                    <h2 className="text-xl font-bold text-gray-900">La cesta</h2>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
                  {cart.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-8">Tu cesta está vacía</p>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-gray-900 truncate">{item.title}</p>
                          <p className="text-xs text-gray-500">{formatCOP(item.price)}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 rounded bg-gray-100 hover:bg-gray-200 cursor-pointer"
                            >
                              <Minus className="w-3 h-3 text-gray-600" />
                            </button>
                            <span className="text-xs font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1 rounded bg-gray-100 hover:bg-gray-200 cursor-pointer"
                            >
                              <Plus className="w-3 h-3 text-gray-600" />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-300 hover:text-red-500 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Subtotal</span>
                  <span>{formatCOP(total)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Envío</span>
                  <span className="text-emerald-600 font-bold">Gratis</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-gray-900 pt-2 border-t">
                  <span>Total</span>
                  <span>{formatCOP(total)}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className="w-full bg-[#e0533c] hover:bg-[#c8432d] disabled:bg-gray-200 text-white font-bold py-3 px-4 rounded-2xl text-xs flex items-center justify-between transition-colors mt-2 cursor-pointer"
                >
                  <span>Pedir ahora</span>
                  <span>{formatCOP(total)} →</span>
                </button>
              </div>
            </aside>
          )}
        </>
      )}

      {/* Modal Auth */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full relative">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-gray-900 mb-1">
              {isRegisterMode ? 'Crear Cuenta' : 'Iniciar Sesión'}
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              Ingresa tus datos o usa Admin: <strong>admin@miga.com</strong> /{' '}
              <strong>admin123</strong>
            </p>

            {authError && (
              <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl mb-4">{authError}</div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {isRegisterMode && (
                <input
                  type="text"
                  placeholder="Nombre completo"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  className="w-full bg-gray-100 px-4 py-2.5 rounded-xl text-xs outline-none"
                />
              )}
              <input
                type="email"
                placeholder="Correo electrónico"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full bg-gray-100 px-4 py-2.5 rounded-xl text-xs outline-none"
              />
              <input
                type="password"
                placeholder="Contraseña"
                value={authPass}
                onChange={(e) => setAuthPass(e.target.value)}
                className="w-full bg-gray-100 px-4 py-2.5 rounded-xl text-xs outline-none"
              />

              <button
                type="submit"
                className="w-full bg-gray-900 text-white font-bold py-2.5 rounded-xl text-xs hover:bg-gray-800 transition-colors mt-2 cursor-pointer"
              >
                {isRegisterMode ? 'Registrarse' : 'Ingresar'}
              </button>
            </form>

            <div className="mt-4 text-center">
              <button
                onClick={() => {
                  setIsRegisterMode(!isRegisterMode);
                  setAuthError('');
                }}
                className="text-xs text-[#e0533c] hover:underline font-semibold cursor-pointer"
              >
                {isRegisterMode ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Confirmación */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center relative shadow-2xl">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-2">¡Pedido Realizado!</h2>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
              Tu pedido ha sido enviado con éxito a la cocina. Puedes seguir el recorrido en tiempo
              real.
            </p>

            <button
              onClick={() => {
                setShowSuccessModal(false);
                setActiveTab('orders');
              }}
              className="w-full bg-[#e0533c] text-white font-bold py-3 rounded-2xl text-xs hover:bg-[#c8432d] transition-colors shadow-md cursor-pointer"
            >
              Ver mis pedidos →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <MainApp />
      </CartProvider>
    </AuthProvider>
  );
}