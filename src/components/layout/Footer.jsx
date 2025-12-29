import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ShoppingBag, Globe, ArrowUpRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative bg-slate-950 text-white overflow-hidden pt-32 pb-12 transition-colors duration-500">
            {/* Visual Background Decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
            <div className="absolute bottom-0 right-0 p-80 bg-primary-600/5 blur-[120px] rounded-full -mr-40 -mb-40" />

            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 pb-24 border-b border-white/5">

                    {/* Brand Manifesto */}
                    <div className="lg:col-span-5 space-y-10">
                        <Link to="/" className="group flex items-center gap-4">
                            <div className="w-14 h-14 bg-primary-600 rounded-[20px] flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-500">
                                <ShoppingBag className="h-7 w-7 text-white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-3xl font-[900] tracking-tighter leading-none">LUXE<span className="text-primary-600">.</span></span>
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">The Future of Commerce</span>
                            </div>
                        </Link>
                        <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-md italic">
                            "We don't just sell assets; we curate the digital future for the next generation of global citizens."
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter, Globe].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 glass-modern !bg-white/5 rounded-2xl flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-500 border border-white/10 hover:border-transparent">
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Dynamic Navigation */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
                        <div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary-500 mb-10">Departments</h3>
                            <ul className="space-y-6">
                                {['Smartphones', 'Laptops', 'Fragrances', 'Fresh Groceries', 'Watches'].map(cat => (
                                    <li key={cat}>
                                        <Link to="/products" className="group flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors">
                                            {cat}
                                            <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary-500 mb-10">Ecosystem</h3>
                            <ul className="space-y-6">
                                {['Infinity Hub', 'Luxe Elite', 'Asset Tracking', 'Secure Vault', 'Dev Portal'].map(item => (
                                    <li key={item}>
                                        <Link to="#" className="group flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors">
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="col-span-2 md:col-span-1">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary-500 mb-10">Global Desk</h3>
                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl"><MapPin className="h-4 w-4 text-primary-500" /></div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Location</span>
                                        <span className="text-sm font-bold">12th Sector, Neo-Tokyo Hub</span>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl"><Phone className="h-4 w-4 text-primary-500" /></div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Contact</span>
                                        <span className="text-sm font-bold">+1-800-INFINITY</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col gap-2">
                        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">
                            © 2025 LUXE CO. ALL ASSETS PROTECTED BY QUANTUM ENCRYPTION
                        </div>
                        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500/60">
                            Website Created by Kishore
                        </div>
                    </div>
                    <div className="flex gap-10">
                        {['Privacy Protocol', 'Security Terms', 'License'].map(t => (
                            <a key={t} href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-primary-500 transition-colors">{t}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
