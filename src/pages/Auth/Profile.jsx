import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Package, MapPin, Heart, LogOut, Settings, CreditCard, ChevronRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const sections = [
        { icon: <Package className="h-5 w-5" />, title: 'Asset Ledger', desc: 'Manage your previous acquisitions', path: '#' },
        { icon: <Heart className="h-5 w-5" />, title: 'High Interests', desc: 'Saved for future investment', path: '/wishlist' },
        { icon: <MapPin className="h-5 w-5" />, title: 'Vault Locations', desc: 'Secure delivery endpoints', path: '#' },
        { icon: <CreditCard className="h-5 w-5" />, title: 'Wallet Balance', desc: 'Manage digital payment vaults', path: '#' },
        { icon: <Settings className="h-5 w-5" />, title: 'Control Panel', desc: 'System preferences & security', path: '#' },
    ];

    return (
        <div className="bg-mesh min-h-screen pt-20 pb-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Futuristic Profile Header */}
                <div className="relative mb-20 surface-card p-12 overflow-hidden group">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/10 blur-[100px] -mr-64 -mt-64" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                        <div className="relative">
                            <div className="w-32 h-32 bg-slate-950 dark:bg-primary-600 rounded-[40px] flex items-center justify-center text-white ring-8 ring-slate-100 dark:ring-white/5 shadow-2xl overflow-hidden group-hover:rotate-6 transition-transform duration-500">
                                <User className="h-16 w-16" />
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 border-4 border-white dark:border-[#0f172a] rounded-2xl flex items-center justify-center shadow-xl">
                                <ShieldCheck className="h-5 w-5 text-white" />
                            </div>
                        </div>

                        <div className="flex-grow text-center md:text-left space-y-4">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-600/10 text-primary-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                                <Sparkles className="h-3 w-3" />
                                Luxe Elite Member
                            </div>
                            <h1 className="text-4xl md:text-6xl font-[900] dark:text-white uppercase tracking-tighter">
                                {user?.name}<span className="text-primary-600 italic">.</span>
                            </h1>
                            <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs flex items-center justify-center md:justify-start gap-3">
                                {user?.email}
                                <span className="opacity-20">|</span>
                                Joined Oct 2025
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <button onClick={handleLogout} className="btn-neo bg-red-500 text-white shadow-red-500/20">
                                <LogOut className="h-5 w-5" />
                                <span>Security Sign Out</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Dashboard Grid */}
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Sidebar Stats */}
                    <div className="lg:col-span-1 space-y-10">
                        <div className="surface-card p-10 space-y-8">
                            <h3 className="text-xs font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.4em]">Account Metrics</h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <span className="text-2xl font-[900] dark:text-white tabular-nums">12</span>
                                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Acquisitions</p>
                                </div>
                                <div className="space-y-2">
                                    <span className="text-2xl font-[900] text-emerald-500 tabular-nums">04</span>
                                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-wider">In Transit</p>
                                </div>
                            </div>
                            <div className="p-6 bg-slate-50 dark:bg-white/5 rounded-3xl space-y-4">
                                <div className="flex items-center justify-between">
                                    <Zap className="h-5 w-5 text-primary-600" />
                                    <span className="text-xs font-black text-primary-600">84% SAVED</span>
                                </div>
                                <p className="text-xs font-medium text-slate-500 leading-relaxed">
                                    You've saved roughly $1,240 this month using Elite rewards.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Sections */}
                    <div className="lg:col-span-2 space-y-6">
                        <h3 className="text-xs font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.4em] mb-8">System Access</h3>
                        <div className="grid sm:grid-cols-2 gap-6">
                            {sections.map((section, i) => (
                                <Link
                                    key={i}
                                    to={section.path}
                                    className="group flex items-center p-8 surface-card hover:-translate-y-2"
                                >
                                    <div className="w-16 h-16 bg-slate-100 dark:bg-white/5 rounded-[24px] flex items-center justify-center text-slate-900 dark:text-white group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 mr-6">
                                        {section.icon}
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="text-sm font-black text-slate-950 dark:text-white uppercase tracking-tight">{section.title}</h3>
                                        <p className="text-[10px] text-slate-400 font-bold tracking-wider mt-2 group-hover:text-primary-500 transition-colors uppercase">{section.desc}</p>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-primary-600 group-hover:translate-x-2 transition-all" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Profile;
