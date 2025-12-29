import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Mail, Lock, ArrowRight, Github, Chrome, Sparkles, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Mock login logic
        if (formData.email && formData.password) {
            login({ name: formData.email.split('@')[0], email: formData.email });
            addToast('System Access Granted. Welcome back.');
            navigate('/');
        } else {
            setError('Invalid identity credentials');
        }
    };

    return (
        <div className="bg-mesh min-h-screen flex items-center justify-center p-6 pb-32">
            <div className="relative w-full max-w-6xl grid lg:grid-cols-2 bg-white dark:bg-[#0f172a] rounded-[64px] shadow-card-reg overflow-hidden border border-slate-100 dark:border-white/5">

                {/* Left Pane: Cinematic Visual */}
                <div className="hidden lg:flex flex-col justify-between p-24 bg-slate-950 text-white relative">
                    <div className="absolute inset-0 z-0">
                        <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&q=80" className="w-full h-full object-cover opacity-20 filter grayscale hover:grayscale-0 transition-all duration-[5s] scale-110" alt="tech" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    </div>

                    <div className="relative z-10">
                        <Link to="/" className="text-4xl font-[900] tracking-tighter leading-none flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary-600 rounded-2xl rotate-12" />
                            LUXE<span className="text-primary-600 italic">.</span>
                        </Link>
                    </div>

                    <div className="relative z-10 space-y-8">
                        <h2 className="text-8xl leading-[0.8] uppercase tracking-tighter">Secure<br /><span className="text-primary-500">Gateway.</span></h2>
                        <p className="text-xl text-slate-400 font-medium max-w-sm leading-relaxed">
                            Synchronize your profile across the global marketplace and resume your luxury curation.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.5em] opacity-40">
                        <span>Network Status: Online</span>
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    </div>
                </div>

                {/* Right Pane: Form */}
                <div className="p-12 md:p-24 space-y-16">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-600/10 text-primary-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                            <ShieldCheck className="h-3 w-3" />
                            Encrypted Connection
                        </div>
                        <h1 className="text-5xl font-[900] dark:text-white uppercase tracking-tighter">Identify Yourself</h1>
                        <p className="text-slate-500 font-medium">New to the vault? <Link to="/register" className="text-primary-600 font-black hover:underline uppercase text-xs ml-2">Initiate Membership</Link></p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-10">
                        {error && (
                            <div className="p-6 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-500 rounded-r-2xl">
                                <p className="text-xs font-black text-red-600 dark:text-red-400 uppercase tracking-widest">{error}</p>
                            </div>
                        )}

                        <div className="space-y-8">
                            <div className="space-y-3 group">
                                <label className="text-[10px] font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.4em] ml-2">Digital Signature (Email)</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="name@vault.com"
                                        className="w-full pl-16 pr-6 py-6 bg-slate-50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-[#0f172a] focus:border-primary-500/30 rounded-[28px] focus:outline-none transition-all duration-500 font-semibold text-slate-900 dark:text-white"
                                    />
                                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-300 group-focus-within:text-primary-600 transition-colors" />
                                </div>
                            </div>

                            <div className="space-y-3 group">
                                <div className="flex justify-between items-center ml-2">
                                    <label className="text-[10px] font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.4em]">Access Key</label>
                                    <Link to="#" className="text-[10px] font-black text-primary-600 uppercase tracking-widest hover:underline">Lost access?</Link>
                                </div>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="w-full pl-16 pr-16 py-6 bg-slate-50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-[#0f172a] focus:border-primary-500/30 rounded-[28px] focus:outline-none transition-all duration-500 font-semibold text-slate-900 dark:text-white"
                                    />
                                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-300 group-focus-within:text-primary-600 transition-colors" />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 pt-4">
                            <button type="submit" className="btn-neo-primary flex-grow h-22 text-xl font-black group">
                                <span>Authenticate</span>
                                <ArrowRight className="h-7 w-7 group-hover:translate-x-4 transition-transform duration-500" />
                            </button>
                        </div>
                    </form>

                    <div className="space-y-10">
                        <div className="relative flex items-center justify-center">
                            <div className="w-full h-px bg-slate-100 dark:bg-white/5" />
                            <span className="absolute px-8 bg-white dark:bg-[#0f172a] text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">External Hubs</span>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <button className="flex items-center justify-center gap-4 py-6 bg-slate-50 dark:hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 rounded-[24px] transition-all font-black text-[10px] uppercase tracking-[0.2em] dark:text-white">
                                <Github className="h-6 w-6" />
                                <span>Identity Github</span>
                            </button>
                            <button className="flex items-center justify-center gap-4 py-6 bg-slate-50 dark:hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 rounded-[24px] transition-all font-black text-[10px] uppercase tracking-[0.2em] dark:text-white">
                                <Chrome className="h-6 w-6 text-primary-600" />
                                <span>Identity Google</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
