import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Mail, Lock, User, ArrowRight, Github, Chrome, Sparkles, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        // Mock registration
        register({ name: formData.name, email: formData.email });
        addToast(`Welcome to the elite, ${formData.name}!`);
        navigate('/');
    };

    return (
        <div className="bg-mesh min-h-screen flex items-center justify-center p-6 pb-32">
            <div className="relative w-full max-w-6xl grid lg:grid-cols-2 bg-white dark:bg-[#0f172a] rounded-[64px] shadow-card-reg dark:shadow-slate-950/50 overflow-hidden border border-slate-100 dark:border-white/5">

                {/* Left: Interactive Visual Content */}
                <div className="hidden lg:flex flex-col justify-between p-20 bg-slate-950 text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-indigo-600/20" />
                    <div className="absolute top-0 right-0 p-40 bg-primary-500/10 blur-[100px] rounded-full -mr-20 -mt-20" />

                    <div className="relative z-10">
                        <Link to="/" className="text-4xl font-[900] tracking-tighter leading-none flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary-600 rounded-2xl" />
                            LUXE<span className="text-primary-600 italic">.</span>
                        </Link>
                    </div>

                    <div className="relative z-10 space-y-8">
                        <h2 className="text-7xl leading-[0.85] uppercase tracking-tighter">Enter<br /><span className="text-primary-500">The Vault.</span></h2>
                        <p className="text-xl text-slate-400 font-medium max-w-md leading-relaxed">
                            Join 50 million elite members and gain immediate access to world-class inventory and private drops.
                        </p>
                        <div className="flex -space-x-4 pt-10">
                            {[1, 2, 3, 4].map(i => (
                                <img key={i} src={`https://i.pravatar.cc/100?u=reg${i}`} className="w-14 h-14 rounded-full border-4 border-slate-950" alt="member" />
                            ))}
                            <div className="w-14 h-14 rounded-full bg-primary-600 border-4 border-slate-950 flex items-center justify-center text-[10px] font-black">
                                +8K
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
                        <span>Terms</span>
                        <div className="w-1 h-1 bg-white rounded-full" />
                        <span>Security</span>
                        <div className="w-1 h-1 bg-white rounded-full" />
                        <span>Privacy</span>
                    </div>
                </div>

                {/* Right: Modern Registration Form */}
                <div className="p-12 md:p-24 space-y-12">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-600/10 text-primary-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                            <Sparkles className="h-3 w-3" />
                            Priority Processing
                        </div>
                        <h1 className="text-4xl font-[900] dark:text-white uppercase tracking-tighter">Build Your Profile</h1>
                        <p className="text-slate-500 font-medium">Already have an account? <Link to="/login" className="text-primary-600 font-black hover:underline uppercase text-xs ml-1">Sign In</Link></p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {error && (
                            <div className="p-6 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-500 rounded-r-2xl">
                                <p className="text-xs font-black text-red-600 dark:text-red-400 uppercase tracking-widest leading-none">{error}</p>
                            </div>
                        )}

                        <div className="space-y-6">
                            <div className="space-y-2 group">
                                <label className="text-[10px] font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.3em] ml-2">Display Name</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="E.g. Alexander Knight"
                                        className="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-[#0f172a] focus:border-primary-500/30 rounded-[24px] focus:outline-none transition-all duration-500 font-semibold text-slate-900 dark:text-white"
                                    />
                                    <User className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                                </div>
                            </div>

                            <div className="space-y-2 group">
                                <label className="text-[10px] font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.3em] ml-2">Digital Signature (Email)</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="alex@vault.com"
                                        className="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-[#0f172a] focus:border-primary-500/30 rounded-[24px] focus:outline-none transition-all duration-500 font-semibold text-slate-900 dark:text-white"
                                    />
                                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2 group">
                                    <label className="text-[10px] font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.3em] ml-2">Access Key</label>
                                    <div className="relative">
                                        <input
                                            type="password"
                                            name="password"
                                            required
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                            className="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-[#0f172a] focus:border-primary-500/30 rounded-[24px] focus:outline-none transition-all duration-500 font-semibold text-slate-900 dark:text-white"
                                        />
                                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                                    </div>
                                </div>

                                <div className="space-y-2 group">
                                    <label className="text-[10px] font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.3em] ml-2">Verify Access Key</label>
                                    <div className="relative">
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            required
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                            className="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-white/5 border border-transparent focus:bg-white dark:focus:bg-[#0f172a] focus:border-primary-500/30 rounded-[24px] focus:outline-none transition-all duration-500 font-semibold text-slate-900 dark:text-white"
                                        />
                                        <ShieldCheck className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn-neo-primary w-full h-20 text-lg font-black group">
                            <span>Initiate Membership</span>
                            <ArrowRight className="h-6 w-6 group-hover:translate-x-3 transition-transform duration-500" />
                        </button>
                    </form>

                    <div className="space-y-8 pt-8">
                        <div className="relative flex items-center justify-center">
                            <div className="w-full h-px bg-slate-100 dark:bg-white/5" />
                            <span className="absolute px-6 bg-white dark:bg-[#0f172a] text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital Hubs</span>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <button className="flex items-center justify-center gap-4 py-5 bg-slate-50 dark:bg-white/5 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/10 transition-all font-black text-[10px] uppercase tracking-widest dark:text-white">
                                <Github className="h-5 w-5" />
                                <span>Github Vault</span>
                            </button>
                            <button className="flex items-center justify-center gap-4 py-5 bg-slate-50 dark:bg-white/5 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/10 transition-all font-black text-[10px] uppercase tracking-widest dark:text-white">
                                <Chrome className="h-5 w-5 text-primary-600" />
                                <span>Google Hub</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
