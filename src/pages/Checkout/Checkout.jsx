import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle, CreditCard, Truck, ShieldCheck, ChevronRight, Package, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        zipCode: '',
        country: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const subtotal = getCartTotal();
    const shipping = subtotal > 100 ? 0 : 15;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const handleNext = (e) => {
        e.preventDefault();
        setStep(step + 1);
        if (step === 2) {
            // Logic for complete order
            setTimeout(() => {
                clearCart();
            }, 500);
        }
    };

    if (cartItems.length === 0 && step < 3) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-24 text-center">
                <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                <Link to="/products" className="btn btn-primary">Go Shopping</Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Progress Stepper */}
            {step < 3 && (
                <div className="max-w-3xl mx-auto mb-12">
                    <div className="flex items-center justify-between relative">
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-10" />
                        <div className={`absolute top-1/2 left-0 h-0.5 bg-primary-500 -translate-y-1/2 -z-10 transition-all duration-500 ${step === 1 ? 'w-0' : 'w-full'}`} />

                        {[1, 2, 3].map((s) => (
                            <div key={s} className="flex flex-col items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${step >= s ? 'bg-primary-600 text-white scale-110 shadow-lg shadow-primary-500/30' : 'bg-white border-2 border-slate-200 text-slate-400'
                                    }`}>
                                    {step > s ? <CheckCircle className="h-6 w-6" /> : s}
                                </div>
                                <span className={`text-xs font-bold mt-2 uppercase tracking-wider ${step >= s ? 'text-primary-600' : 'text-slate-400'}`}>
                                    {s === 1 ? 'Shipping' : s === 2 ? 'Payment' : 'Review'}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {step === 3 ? (
                <div className="max-w-2xl mx-auto text-center py-16 animate-in zoom-in duration-500">
                    <div className="inline-flex items-center justify-center p-6 bg-emerald-50 rounded-full mb-8">
                        <CheckCircle className="h-20 w-20 text-emerald-500" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 mb-4">Order Confirmed!</h1>
                    <p className="text-xl text-slate-600 mb-10">Thank you for your purchase. We've sent a confirmation email to your registered address.</p>
                    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 mb-10 text-left">
                        <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                            <Package className="h-5 w-5 mr-2 text-primary-500" />
                            Order Summary
                        </h3>
                        <div className="space-y-2 text-sm text-slate-600">
                            <div className="flex justify-between">
                                <span>Order Number:</span>
                                <span className="font-bold text-slate-900">#LX-{Math.floor(Math.random() * 900000) + 100000}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Date:</span>
                                <span className="font-bold text-slate-900">{new Date().toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between pt-2 border-t border-slate-200 mt-2">
                                <span>Total Amount:</span>
                                <span className="font-bold text-primary-600">${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                    <Link to="/products" className="btn btn-primary px-12 py-4 text-lg">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Form Area */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handleNext} className="space-y-8">
                            {step === 1 && (
                                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm animate-in slide-in-from-right duration-500">
                                    <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                                        <Truck className="h-6 w-6 mr-3 text-primary-500" />
                                        Shipping Information
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700">First Name</label>
                                            <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700">Last Name</label>
                                            <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all" placeholder="Doe" />
                                        </div>
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-sm font-bold text-slate-700">Address</label>
                                            <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all" placeholder="123 Street Name" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700">City</label>
                                            <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all" placeholder="New York" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700">Zip Code</label>
                                            <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all" placeholder="10001" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm animate-in slide-in-from-right duration-500">
                                    <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                                        <CreditCard className="h-6 w-6 mr-3 text-primary-500" />
                                        Payment Details
                                    </h2>
                                    <div className="space-y-6">
                                        <div className="bg-slate-900 p-6 rounded-2xl text-white mb-8 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                                <CreditCard className="h-24 w-24" />
                                            </div>
                                            <div className="relative z-10">
                                                <div className="flex justify-between items-start mb-12">
                                                    <div className="h-10 w-14 bg-yellow-500/20 rounded-md border border-yellow-500/30" />
                                                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-6 brightness-200" alt="Visa" />
                                                </div>
                                                <div className="text-xl tracking-[0.25em] font-mono mb-4">•••• •••• •••• ••••</div>
                                                <div className="flex justify-between text-xs font-mono uppercase opacity-70 tracking-widest">
                                                    <span>Card Holder</span>
                                                    <span>Expires</span>
                                                </div>
                                                <div className="flex justify-between font-mono tracking-widest mt-1 uppercase">
                                                    <span>Your Name</span>
                                                    <span>MM/YY</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700">Card Number</label>
                                            <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all" placeholder="0000 0000 0000 0000" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-slate-700">Expiry Date</label>
                                                <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all" placeholder="MM/YY" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-slate-700">CVV</label>
                                                <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all" placeholder="123" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="flex items-center justify-between mt-10">
                                {step === 2 && (
                                    <button type="button" onClick={() => setStep(1)} className="flex items-center text-slate-500 font-bold hover:text-slate-900 transition-colors">
                                        <ArrowLeft className="h-5 w-5 mr-2" />
                                        Back to Shipping
                                    </button>
                                )}
                                <button type="submit" className={`btn btn-primary px-10 py-4 text-lg ml-auto ${step === 2 ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20' : ''}`}>
                                    {step === 1 ? 'Go to Payment' : 'Complete Purchase'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Sidebar Area */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 sticky top-24">
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                                <Package className="h-5 w-5 mr-3 text-slate-400" />
                                Your Order
                            </h2>

                            <div className="space-y-4 max-h-60 overflow-y-auto mb-6 pr-2 custom-scrollbar">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-4 items-center">
                                        <div className="h-16 w-16 bg-white rounded-xl border border-slate-200 p-2 flex-shrink-0">
                                            <img src={item.image} className="w-full h-full object-contain" alt={item.title} />
                                        </div>
                                        <div className="flex-grow min-w-0">
                                            <h4 className="text-sm font-bold text-slate-900 truncate">{item.title}</h4>
                                            <p className="text-xs text-slate-500">Qty: {item.quantity} x ${item.price}</p>
                                        </div>
                                        <span className="text-sm font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 pt-6 border-t border-slate-200">
                                <div className="flex justify-between text-sm text-slate-600">
                                    <span>Subtotal</span>
                                    <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-slate-600">
                                    <span>Shipping</span>
                                    <span className="font-bold text-emerald-600">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                                </div>
                                <div className="flex justify-between text-sm text-slate-600">
                                    <span>Tax (8%)</span>
                                    <span className="font-bold text-slate-900">${tax.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-xl pt-4 border-t border-slate-200">
                                    <span className="font-bold text-slate-900">Total</span>
                                    <span className="font-black text-primary-600">${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="mt-8 p-4 bg-primary-50 rounded-2xl border border-primary-100 flex items-start space-x-3">
                                <ShieldCheck className="h-5 w-5 text-primary-600 mt-0.5" />
                                <p className="text-xs text-primary-900 font-medium leading-relaxed">
                                    Your transaction is secure with 256-bit SSL encryption and PCI DSS compliance.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Checkout;
