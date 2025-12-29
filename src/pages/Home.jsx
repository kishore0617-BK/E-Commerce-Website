import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, Zap, Star, Tag, Gift, Clock, Watch, Carrot, Smartphone, Shirt, Sparkles, Play } from 'lucide-react';
import ProductCard from '../components/products/ProductCard';
import ProductSkeleton from '../components/products/ProductSkeleton';
import { fetchAllProducts } from '../api/productApi';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [deals, setDeals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const allProducts = await fetchAllProducts();
                setFeaturedProducts(allProducts.slice(0, 8));
                setDeals(allProducts.filter(p => p.category === 'smartphones').slice(0, 4));
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const categories = [
        { name: "Chrono Luxury", items: "150+ Styles", icon: <Watch className="h-6 w-6 text-white" />, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80", path: "/products?category=mens-watches", color: "from-amber-500/20" },
        { name: "Fresh Harvest", items: "Organic", icon: <Carrot className="h-6 w-6 text-white" />, image: "https://images.unsplash.com/photo-1540348835994-3200dc0bcd11?w=600&q=80", path: "/products?category=groceries", color: "from-emerald-500/20" },
        { name: "Next-Gen Tech", items: "A.I Ready", icon: <Smartphone className="h-6 w-6 text-white" />, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80", path: "/products?category=smartphones", color: "from-blue-500/20" },
        { name: "Vogue Edit", items: "High Fashion", icon: <Shirt className="h-6 w-6 text-white" />, image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80", path: "/products?category=tops", color: "from-rose-500/20" },
    ];

    return (
        <div className="bg-mesh min-h-screen">
            {/* Dynamic Futuristic Hero */}
            <section className="relative min-h-[95vh] flex items-center overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-[120px] -mr-96 -mt-96 animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px] -ml-44 -mb-44 animate-bounce-slow" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex justify-center">
                    <div className="max-w-4xl text-center space-y-12 flex flex-col items-center">
                        <div className="inline-flex items-center space-x-3 px-6 py-2 bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-full shadow-2xl">
                            <Sparkles className="h-4 w-4 text-primary-500 animate-spin-slow" />
                            <span className="text-[10px] font-black tracking-[0.3em] uppercase dark:text-primary-400">The Future of Shopping is Here</span>
                        </div>

                        <h1 className="text-slate-950 dark:text-white">
                            CURATING<br />
                            <span className="text-gradient">EXCELLENCE.</span>
                        </h1>

                        <p className="text-xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
                            Experience an unparalleled journey through the world's most desired labels and fresh daily essentials.
                        </p>

                        <div className="flex flex-wrap gap-10 items-center justify-center">
                            <Link to="/products" className="btn-neo btn-neo-primary group">
                                <span className="relative z-10">Start Exploring</span>
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-500" />
                            </Link>
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4].map(i => (
                                    <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-12 h-12 rounded-full border-4 border-white dark:border-[#030711] object-cover" alt="user" />
                                ))}
                                <div className="w-12 h-12 rounded-full bg-primary-600 border-4 border-white dark:border-[#030711] flex items-center justify-center text-white text-[10px] font-black">
                                    +12K
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-16 pt-16 border-t border-slate-200 dark:border-white/5 w-full">
                            {[["1.2K+", "Global Brands"], ["50M+", "Trusted By"], ["24H", "Delivery"]].map(([head, sub], i) => (
                                <div key={i}>
                                    <div className="text-4xl font-[800] text-slate-900 dark:text-white tabular-nums">{head}</div>
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{sub}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Modern Feature Strip */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="glass-modern rounded-[48px] p-2 flex flex-col md:flex-row gap-2">
                    {[
                        { icon: <Truck className="h-6 w-6" />, title: "Rapid Ship", desc: "Global fulfillment" },
                        { icon: <ShieldCheck className="h-6 w-6" />, title: "Secure Vault", desc: "A.I Protection" },
                        { icon: <Zap className="h-6 w-6" />, title: "Infinity Support", desc: "Expert care" },
                        { icon: <Gift className="h-6 w-6" />, title: "Elite Loyalty", desc: "Insider rewards" },
                    ].map((feature, i) => (
                        <div key={i} className="flex-1 p-8 rounded-[40px] hover:bg-white dark:hover:bg-white/5 transition-all duration-500 group">
                            <div className="flex items-center gap-6">
                                <div className="p-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl group-hover:bg-primary-600 group-hover:text-white transition-all">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-900 dark:text-white text-base leading-none mb-1">{feature.title}</h3>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{feature.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Grid Categories - Futuristic Hover */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-20 space-y-4">
                    <span className="text-xs font-black tracking-[0.5em] text-primary-600 dark:text-primary-400 uppercase">Discovery Hub</span>
                    <h2 className="text-slate-900 dark:text-white">THE NEW DEPARTMENTS</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {categories.map((cat, i) => (
                        <Link
                            key={i}
                            to={cat.path}
                            className="group relative h-[500px] overflow-hidden rounded-[48px] surface-card"
                        >
                            <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-[2s]"
                            />
                            <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} to-slate-950/20 group-hover:opacity-100 transition-opacity`} />
                            <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-all duration-500" />

                            <div className="absolute top-10 right-10 p-5 glass-modern rounded-3xl opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-2xl">
                                {cat.icon}
                            </div>

                            <div className="absolute bottom-10 left-10 right-10 text-white">
                                <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black tracking-widest uppercase mb-4">
                                    {cat.items}
                                </div>
                                <h3 className="text-4xl font-black leading-[0.9] mb-6">{cat.name}</h3>
                                <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                                    <span>Explore Department</span>
                                    <div className="w-8 h-[2px] bg-primary-500" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Deal of the Week - Futuristic Card */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="relative bg-slate-950 rounded-[64px] p-2 overflow-hidden">
                    <div className="absolute top-0 right-0 p-40 bg-primary-600/30 blur-[120px] rounded-full -mr-20 -mt-20" />
                    <div className="relative z-10 p-16 md:p-24 flex flex-col md:flex-row items-center gap-20 border border-white/5 rounded-[62px]">
                        <div className="flex-1 space-y-10 text-white">
                            <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary-600/20 text-primary-400 rounded-full text-[10px] font-black tracking-widest uppercase">
                                <Tag className="h-4 w-4" />
                                Flash Drop Live
                            </div>
                            <h2 className="text-7xl leading-[0.85]">TECH<br /><span className="text-primary-500 italic">GENESIS.</span></h2>
                            <p className="text-xl text-slate-400 font-medium max-w-md leading-relaxed">
                                The definitive collection of future hardware. Redefining your digital boundaries with style.
                            </p>
                            <div className="flex items-center gap-10">
                                <div className="text-5xl font-black text-gradient">70% OFF</div>
                                <Link to="/products?category=smartphones" className="btn-neo bg-white text-slate-950 hover:bg-primary-500 hover:text-white">
                                    Unlock Now
                                </Link>
                            </div>
                        </div>
                        <div className="flex-1 grid grid-cols-2 gap-8 w-full">
                            {deals.map((item, i) => (
                                <div key={i} className="glass-modern !bg-white/5 p-8 rounded-[40px] border border-white/10 group">
                                    <img src={item.image} className="h-32 w-full object-contain mb-8 group-hover:scale-125 transition-transform duration-700 filter drop-shadow-glow" alt="tech" />
                                    <h4 className="text-white font-bold text-sm truncate uppercase tracking-widest opacity-80">{item.title}</h4>
                                    <div className="text-2xl font-black text-primary-400 mt-2">${item.price}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Market Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
                    <div>
                        <span className="text-xs font-black tracking-[0.5em] text-primary-600 dark:text-primary-400 uppercase">Season 2025</span>
                        <h2 className="text-slate-900 dark:text-white mt-4">MARKET HIGHLIGHTS</h2>
                    </div>
                    <Link to="/products" className="group text-sm font-black uppercase tracking-widest flex items-center gap-4 text-slate-900 dark:text-white">
                        <span>Discover Full Catalog</span>
                        <div className="w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover:bg-slate-900 dark:group-hover:bg-primary-600 dark:group-hover:text-white transition-all">
                            <ArrowRight className="h-5 w-5" />
                        </div>
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {loading ? (
                        Array(8).fill(0).map((_, i) => <ProductSkeleton key={i} />)
                    ) : (
                        featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    )}
                </div>
            </section>

        </div>
    );
};

export default Home;
