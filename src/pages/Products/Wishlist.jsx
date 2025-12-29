import React from 'react';
import { useWishlist } from '../../context/WishlistContext';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/products/ProductCard';

const Wishlist = () => {
    const { wishlistItems } = useWishlist();

    if (wishlistItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-24 text-center">
                <div className="inline-flex items-center justify-center p-10 bg-rose-50 rounded-full mb-8">
                    <Heart className="h-16 w-16 text-rose-300 fill-rose-100" />
                </div>
                <h1 className="text-3xl font-black text-slate-900 mb-4">Your Wishlist is Empty</h1>
                <p className="text-slate-500 mb-10 max-w-md mx-auto">Start saving items you love to your wishlist and they'll show up here!</p>
                <Link to="/products" className="btn btn-primary inline-flex items-center space-x-2">
                    <span>Discover Products</span>
                    <ArrowRight className="h-5 w-5" />
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center">
                        My Wishlist
                    </h1>
                    <p className="text-slate-500 mt-2">You have {wishlistItems.length} items saved</p>
                </div>
                <Link to="/products" className="text-primary-600 font-bold flex items-center hover:translate-x-1 transition-transform">
                    Continue Shopping <ArrowRight className="h-5 w-5 ml-1" />
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {wishlistItems.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Wishlist;
