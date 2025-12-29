import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, ChevronDown, PackageSearch, X, Grid, List, Sparkles, ShoppingBag } from 'lucide-react';
import ProductCard from '../../components/products/ProductCard';
import ProductSkeleton from '../../components/products/ProductSkeleton';
import { fetchAllProducts } from '../../api/productApi';

const ITEMS_PER_PAGE = 12;

const ProductListing = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryParam = searchParams.get('category');
    const searchQuery = searchParams.get('search');

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('featured');
    const [showFilters, setShowFilters] = useState(false);
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

    useEffect(() => {
        const getProducts = async () => {
            setLoading(true);
            const data = await fetchAllProducts();
            setProducts(data);
            setLoading(false);
        };
        getProducts();
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        setVisibleCount(ITEMS_PER_PAGE);
    }, [categoryParam, searchQuery, sortBy]);

    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (categoryParam && categoryParam !== 'all') {
            result = result.filter(p => p.category.toLowerCase().includes(categoryParam.toLowerCase()));
        }

        if (searchQuery) {
            result = result.filter(p =>
                p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        switch (sortBy) {
            case 'price-low': result.sort((a, b) => a.price - b.price); break;
            case 'price-high': result.sort((a, b) => b.price - a.price); break;
            case 'rating': result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)); break;
            default: break;
        }

        return result;
    }, [products, categoryParam, searchQuery, sortBy]);

    const visibleProducts = filteredProducts.slice(0, visibleCount);
    const mainCategories = ['all', 'groceries', 'mens-watches', 'womens-watches', 'smartphones', 'laptops', 'fragrances', 'furniture', 'home-decoration', 'skincare', 'tops'];

    return (
        <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#030711] transition-colors duration-500">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-20">

                {/* Futuristic Page Header */}
                <div className="relative mb-24 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
                    <div className="relative z-10 space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600/10 text-primary-600 dark:text-primary-400 rounded-full text-[10px] font-black tracking-[0.3em] uppercase">
                            <Sparkles className="h-4 w-4" />
                            Explore the deep collection
                        </div>
                        <h1 className="text-slate-900 dark:text-white leading-tight mt-4 uppercase tracking-tighter">
                            Global<br /><span className="text-gradient">Marketplace.</span>
                        </h1>
                        <p className="text-lg text-slate-500 dark:text-slate-400 font-medium max-w-xl">
                            Discover {filteredProducts.length} world-class items across specialized departments.
                            Curated daily for the digital elite.
                        </p>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-6">
                        <div className="flex bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 p-1 rounded-2xl shadow-xl">
                            <button className="p-3 bg-slate-950 dark:bg-primary-600 text-white rounded-xl"><Grid className="h-5 w-5" /></button>
                            <button className="p-3 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"><List className="h-5 w-5" /></button>
                        </div>
                        <div className="text-right hidden md:block">
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Assets</div>
                            <div className="text-3xl font-[800] text-slate-900 dark:text-white tabular-nums">{filteredProducts.length.toLocaleString()}</div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Futuristic Sidebar */}
                    <div className={`lg:w-80 space-y-12 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                        <div className="surface-card p-10 space-y-10 group relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-2 h-full bg-primary-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div>
                                <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight mb-8">Departments</h3>
                                <div className="space-y-2">
                                    {mainCategories.map((cat) => (
                                        <button
                                            key={cat}
                                            onClick={() => setSearchParams({ category: cat })}
                                            className={`group flex items-center justify-between w-full px-5 py-4 rounded-2xl transition-all duration-500 ${(categoryParam === cat || (!categoryParam && cat === 'all'))
                                                    ? 'bg-slate-900 dark:bg-primary-600 text-white shadow-2xl scale-105'
                                                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-950 dark:hover:text-white'
                                                }`}
                                        >
                                            <span className="text-xs font-black uppercase tracking-widest capitalize">{cat.replace('-', ' ')}</span>
                                            <div className={`w-2 h-2 rounded-full ${(categoryParam === cat || (!categoryParam && cat === 'all')) ? 'bg-white' : 'bg-slate-200 dark:bg-slate-800'}`} />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="text-[10px] font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.3em] mb-6">Price Filters</h4>
                                <div className="h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                    <div className="w-2/3 h-full bg-primary-600" />
                                </div>
                                <div className="flex justify-between mt-4">
                                    <span className="text-xs font-bold dark:text-white">$0</span>
                                    <span className="text-xs font-bold dark:text-white">$2,500</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-950 rounded-[40px] p-10 text-white relative overflow-hidden group shadow-2xl">
                            <div className="absolute top-0 right-0 p-16 bg-primary-600/20 blur-[60px] rounded-full -mr-10 -mt-10" />
                            <div className="relative z-10 space-y-6">
                                <ShoppingBag className="h-10 w-10 text-primary-500" />
                                <h4 className="text-2xl font-black leading-tight">Join the<br />Luxe Elite.</h4>
                                <p className="text-sm text-slate-400 font-medium leading-relaxed">
                                    Unlock private sales and zero shipping costs for life.
                                </p>
                                <button className="w-full py-4 bg-white text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-primary-600 hover:text-white transition-all transform hover:-translate-y-1">
                                    Get Invitation
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-grow">
                        {/* Sorting Bar */}
                        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-6 bg-white dark:bg-white/5 p-4 rounded-[24px] border border-slate-100 dark:border-white/5 shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Sort Intelligence</div>
                                <select
                                    className="bg-transparent border-none focus:ring-0 text-sm font-black text-slate-900 dark:text-white cursor-pointer"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="featured">Featured Engine</option>
                                    <option value="price-low">Economic Price</option>
                                    <option value="price-high">Premium Price</option>
                                    <option value="rating">Customer Satisfaction</option>
                                </select>
                            </div>

                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="lg:hidden flex items-center gap-3 px-6 py-3 bg-slate-100 dark:bg-white/10 rounded-xl"
                            >
                                <SlidersHorizontal className="h-4 w-4" />
                                <span className="text-xs font-black uppercase">Refine</span>
                            </button>
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                                {Array(6).fill(0).map((_, i) => <ProductSkeleton key={i} />)}
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
                                    {visibleProducts.map(product => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>

                                {visibleCount < filteredProducts.length && (
                                    <div className="mt-32 flex flex-col items-center">
                                        <div className="w-1 h-20 bg-gradient-to-b from-primary-600 to-transparent mb-10" />
                                        <button
                                            onClick={() => setVisibleCount(prev => prev + 12)}
                                            className="group flex flex-col items-center gap-6"
                                        >
                                            <div className="w-20 h-20 bg-slate-900 dark:bg-primary-600 rounded-full flex items-center justify-center text-white shadow-3xl group-hover:scale-110 transition-transform duration-500">
                                                <ChevronDown className="h-8 w-8 group-hover:translate-y-2 transition-transform" />
                                            </div>
                                            <span className="text-xs font-black uppercase tracking-[0.4em] dark:text-white">Expand Horizons</span>
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductListing;
