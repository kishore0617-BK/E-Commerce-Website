import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye, Heart, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { addToast } = useToast();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        addToast(`${product.title.substring(0, 20)}... added to cart!`);
    };

    const handleToggleWishlist = (e) => {
        e.preventDefault(); e.stopPropagation();
        toggleWishlist(product);
        addToast(isInWishlist(product.id) ? 'Removed from wishlist' : 'Added to wishlist', 'info');
    };

    return (
        <div className="group relative flex flex-col h-full bg-white dark:bg-[#0f172a] rounded-[32px] border border-slate-100 dark:border-white/5 shadow-surface hover:shadow-surface-hover hover:-translate-y-4 transition-all duration-700 overflow-hidden">
            {/* Visual Header */}
            <div className="relative aspect-[1/1] p-10 bg-[#f9fafb] dark:bg-slate-900/50 flex items-center justify-center overflow-hidden">
                {/* Floating Badges */}
                <div className="absolute top-6 right-6 z-20 flex flex-col gap-3 translate-x-12 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <button
                        onClick={handleToggleWishlist}
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl backdrop-blur-xl transition-all active:scale-95 ${isInWishlist(product.id) ? 'bg-rose-500 text-white' : 'bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-500 hover:text-rose-500'
                            }`}
                    >
                        <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                    </button>
                    <Link to={`/product/${product.id}`} className="w-12 h-12 bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-200 rounded-2xl flex items-center justify-center shadow-2xl hover:text-primary-600 transition-all">
                        <Eye className="h-5 w-5" />
                    </Link>
                </div>

                {product.price > 150 && (
                    <div className="absolute top-6 left-6 z-20">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 dark:bg-primary-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-2xl">
                            <Sparkles className="h-3 w-3" />
                            Elite Choice
                        </div>
                    </div>
                )}

                <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain filter drop-shadow-2xl mix-blend-multiply dark:mix-blend-normal group-hover:scale-110 transition-transform duration-1000"
                />

                {/* Rapid Add Overlay */}
                <div className="absolute inset-x-6 bottom-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <button
                        onClick={handleAddToCart}
                        className="w-full py-4 bg-slate-900 dark:bg-primary-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-3xl flex items-center justify-center gap-3 hover:bg-primary-600 transition-colors"
                    >
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                    </button>
                </div>
            </div>

            {/* Modern Info Section */}
            <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.2em]">
                        {product.category}
                    </span>
                    <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-black dark:text-white">{product.rating.rate}</span>
                    </div>
                </div>

                <Link to={`/product/${product.id}`} className="block mb-6">
                    <h3 className="text-lg font-[800] text-slate-900 dark:text-white leading-tight line-clamp-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                        {product.title}
                    </h3>
                </Link>

                <div className="mt-auto pt-6 border-t border-slate-50 dark:border-white/5 flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Vault Price</span>
                        <span className="text-2xl font-[900] text-slate-900 dark:text-white tabular-nums">${product.price}</span>
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">
                        {product.stock} units left
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
