import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, LogOut, Heart, ChevronDown, ShoppingBag, Sun, Moon, Bell } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { getCartCount } = useCart();
    const { getWishlistCount } = useWishlist();
    const { user, logout } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e.key === 'Enter' || e.type === 'click') {
            if (searchQuery.trim()) {
                navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
                setSearchQuery('');
                setIsMenuOpen(false);
            }
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 glass-modern border-b border-white/5 shadow-glass transition-all duration-500">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
                <div className="flex justify-between items-center h-24">
                    {/* Futuristic Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="group flex items-center gap-3">
                            <div className="w-12 h-12 bg-slate-950 dark:bg-primary-600 rounded-2xl flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-500">
                                <ShoppingBag className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-[900] tracking-tighter leading-none dark:text-white">LUXE<span className="text-primary-600 italic">.</span></span>
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 dark:text-white">Est 2025</span>
                            </div>
                        </Link>
                    </div>

                    {/* Minimalist Search Area */}
                    <div className="hidden lg:flex flex-grow max-w-2xl mx-16">
                        <div className="relative w-full group">
                            <input
                                type="text"
                                placeholder="Find excellence..."
                                className="w-full pl-14 pr-6 py-4 bg-slate-100/50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-[#0f172a] focus:border-primary-500/30 rounded-[20px] focus:outline-none transition-all duration-500 text-sm font-semibold tracking-wide"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleSearch}
                            />
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                                <kbd className="hidden sm:inline-block px-2 py-1 bg-slate-200 dark:bg-white/10 rounded-md text-[10px] font-black opacity-40 uppercase tracking-tighter">Enter</kbd>
                            </div>
                        </div>
                    </div>

                    {/* Global Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-100/50 dark:bg-white/5 hover:bg-white dark:hover:bg-primary-600/20 text-slate-600 dark:text-slate-400 hover:text-primary-600 transition-all duration-500"
                        >
                            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </button>

                        <Link to="/wishlist" className="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-100/50 dark:bg-white/5 hover:bg-white dark:hover:bg-rose-500/10 text-slate-600 dark:text-slate-400 hover:text-rose-600 transition-all duration-500">
                            <Heart className="h-5 w-5" />
                            {getWishlistCount() > 0 && (
                                <span className="absolute top-2 right-2 flex h-4 min-w-[16px] px-1 items-center justify-center bg-rose-500 text-white text-[9px] font-black rounded-full border-2 border-white dark:border-[#0f172a]">
                                    {getWishlistCount()}
                                </span>
                            )}
                        </Link>

                        <Link to="/cart" className="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-900 dark:bg-primary-600 text-white shadow-xl shadow-primary-500/10 hover:scale-105 active:scale-95 transition-all duration-500">
                            <ShoppingCart className="h-5 w-5" />
                            {getCartCount() > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-6 min-w-[24px] px-1.5 items-center justify-center bg-white text-slate-900 text-[10px] font-black rounded-full border-2 border-slate-950 shadow-2xl">
                                    {getCartCount()}
                                </span>
                            )}
                        </Link>

                        <div className="h-8 w-px bg-slate-200 dark:bg-white/5 mx-2" />

                        {user ? (
                            <div className="relative group">
                                <Link to="/profile" className="flex items-center gap-4 p-2 pl-3 bg-slate-100/50 dark:bg-white/5 border border-transparent hover:border-primary-500/20 rounded-2xl transition-all">
                                    <div className="flex flex-col items-end">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Account</span>
                                        <span className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[80px]">{user.name}</span>
                                    </div>
                                    <div className="w-10 h-10 bg-slate-950 dark:bg-primary-600 rounded-xl flex items-center justify-center text-white ring-4 ring-white dark:ring-[#0f172a] shadow-xl">
                                        <User className="h-4 w-4" />
                                    </div>
                                </Link>
                                <div className="absolute right-0 mt-4 w-60 surface-card opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 translate-y-4 transition-all duration-500 z-50 p-3 overflow-hidden">
                                    <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-white/5 rounded-2xl mb-2">
                                        <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-black text-xs">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-black dark:text-white truncate">{user.name}</span>
                                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Premium Member</span>
                                        </div>
                                    </div>
                                    <Link to="/profile" className="flex items-center gap-4 px-4 py-4 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 rounded-2xl transition-all">
                                        <User className="h-4 w-4" />
                                        <span>Workspace</span>
                                    </Link>
                                    <button onClick={handleLogout} className="w-full flex items-center gap-4 px-4 py-4 text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-2xl transition-all mt-2 border-t border-slate-100 dark:border-white/5">
                                        <LogOut className="h-4 w-4" />
                                        <span>Security Out</span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="px-8 py-4 bg-slate-950 dark:bg-primary-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl">
                                Sign In
                            </Link>
                        )}
                    </div>

                    {/* Mobile Minimalism */}
                    <div className="md:hidden flex items-center gap-3">
                        <button onClick={toggleTheme} className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100/50 dark:bg-white/5">
                            {isDarkMode ? <Sun className="h-5 w-5 text-white" /> : <Moon className="h-5 w-5" />}
                        </button>
                        <Link to="/cart" className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-slate-950 text-white">
                            <ShoppingCart className="h-5 w-5" />
                        </Link>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100/50 dark:bg-white/5">
                            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
