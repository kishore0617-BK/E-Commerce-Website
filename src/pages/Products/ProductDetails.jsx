import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Shield, Truck, RotateCcw, Plus, Minus, ShoppingCart, ChevronRight, Package, CheckCircle2, Sparkles, Zap, ShieldCheck, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { useWishlist } from '../../context/WishlistContext';
import ProductCard from '../../components/products/ProductCard';
import { fetchProductById, fetchAllProducts } from '../../api/productApi';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { addToast } = useToast();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [relatedProducts, setRelatedProducts] = useState([]);

    useEffect(() => {
        const getProduct = async () => {
            setLoading(true);
            try {
                const data = await fetchProductById(id);
                setProduct(data);
                const allProducts = await fetchAllProducts();
                const related = allProducts
                    .filter(p => p.category === data.category && p.id !== id)
                    .slice(0, 4);
                setRelatedProducts(related);
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };
        getProduct();
        setQuantity(1);
        window.scrollTo(0, 0);
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        addToast(`${quantity} x ${product.title.substring(0, 20)}... added to cart!`);
    };

    if (loading) {
        return (
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-24 animate-pulse">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                    <div className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-[64px]" />
                    <div className="space-y-12">
                        <div className="h-8 w-1/4 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                        <div className="h-24 w-full bg-slate-200 dark:bg-slate-800 rounded-[32px]" />
                        <div className="h-40 w-full bg-slate-200 dark:bg-slate-800 rounded-[32px]" />
                    </div>
                </div>
            </div>
        );
    }

    if (!product) return <div className="text-center py-40 font-black text-4xl dark:text-white uppercase tracking-tighter">Asset Registry Empty</div>;

    return (
        <div className="bg-mesh min-h-screen pb-40">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-16">

                {/* Navigation / Breadcrumb */}
                <nav className="flex items-center gap-4 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mb-16">
                    <Link to="/" className="hover:text-primary-600 transition-colors">Infinity</Link>
                    <ChevronRight className="h-3 w-3" />
                    <Link to="/products" className="hover:text-primary-600 transition-colors">Catalog</Link>
                    <ChevronRight className="h-3 w-3" />
                    <span className="text-slate-900 dark:text-white line-clamp-1">{product.title}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 mb-40">
                    {/* Futuristic Visual Stack */}
                    <div className="space-y-10">
                        <div className="relative aspect-square surface-card p-16 flex items-center justify-center group">
                            <div className="absolute top-10 right-10 z-20">
                                <button
                                    onClick={() => toggleWishlist(product)}
                                    className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-3xl transition-all active:scale-95 glass-modern ${isInWishlist(product.id) ? 'bg-rose-500 text-white border-transparent' : 'text-slate-400 dark:text-white hover:text-rose-500'
                                        }`}
                                >
                                    <Heart className={`h-6 w-6 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                                </button>
                            </div>

                            {product.stock < 15 && (
                                <div className="absolute top-10 left-10 inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-red-500/20">
                                    <Zap className="h-4 w-4" />
                                    Crucial Stock: {product.stock} Left
                                </div>
                            )}

                            <img
                                src={product.image}
                                alt={product.title}
                                className="max-h-full max-w-full object-contain filter drop-shadow-detail group-hover:scale-110 transition-transform duration-[3s]"
                            />
                        </div>

                        <div className="grid grid-cols-4 gap-6">
                            {product.images?.slice(0, 4).map((img, i) => (
                                <div key={i} className="aspect-square surface-card p-4 flex items-center justify-center cursor-pointer group hover:border-primary-500">
                                    <img src={img} className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500" alt="Gallery" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Asset Info Stack */}
                    <div className="flex flex-col space-y-12">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary-600/10 text-primary-600 dark:text-primary-400 rounded-full text-[10px] font-black tracking-widest uppercase">
                                <Sparkles className="h-4 w-4" />
                                Premium Registry: {product.category}
                            </div>
                            <h1 className="text-slate-900 dark:text-white leading-[0.85]">{product.title}<span className="text-primary-600">.</span></h1>

                            <div className="flex items-center gap-10 pt-4">
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-2">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating.rate) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-100 dark:text-white/5'}`} />
                                        ))}
                                        <span className="text-xl font-black text-slate-900 dark:text-white ml-2">{product.rating.rate}</span>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{product.rating.count} Global Verifications</span>
                                </div>
                                <div className="h-12 w-px bg-slate-100 dark:bg-white/5" />
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-2 text-emerald-500">
                                        <ShieldCheck className="h-6 w-6" />
                                        <span className="text-xl font-black uppercase tracking-tighter">Verified</span>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Authenticity Guaranteed</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Acquisition Value</span>
                            <div className="flex items-baseline gap-4">
                                <span className="text-8xl font-[900] text-slate-900 dark:text-white tracking-tighter tabular-nums">${product.price}</span>
                                <span className="text-xl text-slate-300 dark:text-slate-600 line-through font-bold">${(product.price * 1.5).toFixed(0)}</span>
                            </div>
                        </div>

                        <div className="surface-card p-10 bg-[#fcfcfd]/50 dark:bg-white/5 border-l-8 border-l-primary-600 rounded-r-[32px] rounded-l-none">
                            <p className="text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed italic">
                                "{product.description}"
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 p-10 glass-modern rounded-[40px]">
                            {[
                                { icon: <Shield className="h-6 w-6" />, head: "Vault Secure", sub: "2yr Warranty" },
                                { icon: <Truck className="h-6 w-6" />, head: "Priority", sub: "Global Express" },
                                { icon: <RotateCcw className="h-6 w-6" />, head: "Refurbish", sub: "Easy Returns" }
                            ].map((f, i) => (
                                <div key={i} className="flex flex-col items-center text-center gap-3">
                                    <div className="p-4 bg-white dark:bg-white/5 rounded-2xl text-primary-600 shadow-xl">
                                        {f.icon}
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest">{f.head}</div>
                                        <div className="text-[10px] font-bold text-slate-400 uppercase">{f.sub}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-8 pt-10">
                            <div className="flex items-center glass-modern p-2 rounded-[32px] sm:w-fit">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-16 h-16 flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 rounded-2xl transition-all text-slate-900 dark:text-white"
                                >
                                    <Minus className="h-6 w-6" />
                                </button>
                                <span className="w-20 text-center text-4xl font-[900] text-slate-900 dark:text-white tabular-nums">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-16 h-16 flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 rounded-2xl transition-all text-slate-900 dark:text-white"
                                >
                                    <Plus className="h-6 w-6" />
                                </button>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className="btn-neo-primary flex-grow h-20 text-xl font-black group"
                            >
                                <ShoppingCart className="h-6 w-6 transition-transform group-hover:-rotate-12" />
                                <span>Engage Purchase</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Similar Acquisitions Grid */}
                {relatedProducts.length > 0 && (
                    <section className="relative z-10 pt-40">
                        <div className="flex items-end justify-between mb-20">
                            <div>
                                <span className="text-xs font-black tracking-[0.5em] text-primary-600 dark:text-primary-400 uppercase">Discover More</span>
                                <h2 className="text-slate-900 dark:text-white mt-4 uppercase">SIMILAR ASSETS</h2>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                            {relatedProducts.map(p => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ProductDetails;
