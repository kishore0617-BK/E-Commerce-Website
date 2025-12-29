import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
    const navigate = useNavigate();

    const subtotal = getCartTotal();
    const shipping = subtotal > 100 ? 0 : 15;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                <div className="inline-flex items-center justify-center p-10 bg-slate-50 rounded-full mb-8">
                    <ShoppingBag className="h-16 w-16 text-slate-300" />
                </div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Your cart is empty</h1>
                <p className="text-slate-500 mb-10 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Explore our latest collection and find something you love!</p>
                <Link to="/products" className="btn btn-primary inline-flex items-center space-x-2">
                    <span>Start Shopping</span>
                    <ArrowRight className="h-5 w-5" />
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center space-x-2 text-sm text-slate-500 mb-8">
                <Link to="/" className="hover:text-primary-600">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <span className="text-slate-900 font-medium">Shopping Cart</span>
            </div>

            <h1 className="text-4xl font-extrabold text-slate-900 mb-10">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items List */}
                <div className="lg:col-span-2 space-y-6">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-6 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-slate-50 rounded-xl overflow-hidden p-4 border border-slate-100">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <div className="flex-grow flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <Link to={`/product/${item.id}`} className="text-lg font-bold text-slate-900 hover:text-primary-600 transition-colors line-clamp-1">
                                        {item.title}
                                    </Link>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>

                                <p className="text-sm text-slate-500 mb-4 capitalize">{item.category}</p>

                                <div className="mt-auto flex items-center justify-between">
                                    <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 p-1">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="p-1.5 hover:bg-white rounded-md transition-colors text-slate-600"
                                        >
                                            <Minus className="h-3 w-3" />
                                        </button>
                                        <span className="w-8 text-center font-bold text-sm text-slate-900">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1.5 hover:bg-white rounded-md transition-colors text-slate-600"
                                        >
                                            <Plus className="h-3 w-3" />
                                        </button>
                                    </div>

                                    <span className="text-xl font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 sticky top-24">
                        <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">Order Summary</h2>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-slate-600">
                                <span>Subtotal</span>
                                <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Shipping</span>
                                <span className="font-bold text-emerald-600">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Estimated Tax (8%)</span>
                                <span className="font-bold text-slate-900">${tax.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="border-t border-slate-200 pt-6 mb-8">
                            <div className="flex justify-between text-xl">
                                <span className="font-bold text-slate-900">Total</span>
                                <span className="font-black text-primary-600">${total.toFixed(2)}</span>
                            </div>
                            {shipping > 0 && (
                                <p className="text-xs text-slate-500 mt-2">Spend ${(100 - subtotal).toFixed(2)} more for free shipping!</p>
                            )}
                        </div>

                        <button
                            onClick={() => navigate('/checkout')}
                            className="w-full btn btn-primary py-4 flex items-center justify-center space-x-3 text-lg"
                        >
                            <span>Proceed to Checkout</span>
                            <ArrowRight className="h-5 w-5" />
                        </button>

                        <div className="mt-8 space-y-4">
                            <div className="flex items-center space-x-3 text-xs text-slate-500 grayscale opacity-50 justify-center">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
                            </div>
                            <p className="text-center text-[10px] text-slate-400">Secure 256-bit SSL Encrypted Payment</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
