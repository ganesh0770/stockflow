import React, { useState } from 'react';

export default function LoginCard({ API_URL, setToken, setGlobalView }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [orgName, setOrgName] = useState('');
    const [authError, setAuthError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // High-Grade UX State Additions
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            setAuthError('Please fill in all security access requirements.');
            return;
        }

        setIsLoading(true);
        setAuthError('');

        const formData = new URLSearchParams();
        formData.append('username', email);
        formData.append('password', password);

        try {
            const res = await fetch(`${API_URL}/auth/token`, { method: 'POST', body: formData });
            const data = await res.json();
            if (res.ok) {
                setToken(data.access_token, rememberMe);
                // If rememberMe is checked, App.jsx handles localStorage. 
                // Otherwise, you could pass a flag if adjusting token expirations.
                // setGlobalView('dashboard');
            } else {
                setAuthError(data.detail || 'Invalid email or password credentials. Verify database entry.');
            }
        } catch {
            setAuthError('Network timeout. Verify your FastAPI backend is live on port 8001.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        if (!email || !password || (!isLogin && !orgName)) {
            setAuthError('All configuration parameters must be supplied.');
            return;
        }

        setIsLoading(true);
        setAuthError('');

        try {
            const res = await fetch(`${API_URL}/auth/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, organization_name: orgName })
            });
            if (res.ok) {
                alert('Successfully Registered.');
                setIsLogin(true);
            } else {
                const data = await res.json();
                setAuthError(data.detail || 'Organization namespace conflict or registration failure.');
            }
        } catch {
            setAuthError('Critical crash handling system initialization vectors.');
        } finally {
            setIsLoading(false);
        }
    };

    // High-Grade UX Helper: Auto-inject demo data for rapid evaluation
    const injectDemoCredentials = () => {
        setEmail('admin@stockflow.com');
        setPassword('password123');
        setOrgName('Global Logistics Hub');
        setAuthError('');
        alert('Demo environment variables injected. Click the submit button to enter.');
    };

    return (
        <div className="min-h-screen w-full flex bg-slate-950 text-slate-100 antialiased overflow-hidden select-none">

            {/* LEFT ASPECT: ENTERPRISE BRAND PANEL */}
            <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative p-16 flex-col justify-between border-r border-slate-800/60">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.06),transparent_60%)]"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_40%,rgba(15,23,42,0.4))]"></div>

                <div className="relative z-10 flex items-center gap-3 text-blue-400 font-black text-2xl tracking-tight">
                    <span className="p-2.5 bg-blue-500/10 rounded-2xl border border-blue-500/20 shadow-xl text-xl">📦</span>
                    <span>StockFlow <span className="text-xs font-semibold text-slate-500 ml-1 font-mono">v1.0</span></span>
                </div>

                <div className="relative z-10 space-y-5 max-w-lg">
                    <div className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
                        <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase">Single-Tenant Storage Node</span>
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tight leading-[1.1]">
                        Automate asset structures with architectural precision.
                    </h1>
                    <p className="text-slate-400 text-sm leading-relaxed font-medium">
                        A secure cloud infrastructure interface engineered specifically for multi-location physical inventory mapping, low-latency status pipelines, and real-time threshold alert propagation.
                    </p>
                </div>

                <div className="relative z-10 flex items-center justify-between text-xs text-slate-500 font-semibold tracking-wide">
                    <span>&copy; 2026 StockFlow Systems Inc.</span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px]">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Org._StockFlow
                    </span>
                </div>
            </div>

            {/* RIGHT ASPECT: UX CONTROLLER TERMINAL */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative overflow-y-auto">
                <div className="w-full max-w-[400px] space-y-6 z-10 my-auto">

                    <div className="space-y-1">
                        <h2 className="text-3xl font-black tracking-tight text-white">
                            {isLogin ? 'Sign In' : 'Get Started'}
                        </h2>
                        <p className="text-xs text-slate-400 font-medium">
                            {isLogin ? 'Provide keys to unlock administrative cluster maps.' : 'Deploy a secure standalone metadata tenant.'}
                        </p>
                    </div>

                    {/* Premium UI Tab Switcher */}
                    <div className="grid grid-cols-2 p-1 bg-slate-900 border border-slate-800 rounded-xl shadow-inner">
                        <button
                            type="button"
                            onClick={() => { setIsLogin(true); setAuthError(''); }}
                            className={`py-2 text-xs font-bold rounded-lg transition-all ${isLogin ? 'bg-slate-800 text-white shadow-md border border-slate-700/30' : 'text-slate-400 hover:text-slate-200'}`}
                        >
                            Sign In
                        </button>
                        <button
                            type="button"
                            onClick={() => { setIsLogin(false); setAuthError(''); }}
                            className={`py-2 text-xs font-bold rounded-lg transition-all ${!isLogin ? 'bg-slate-800 text-white shadow-md border border-slate-700/30' : 'text-slate-400 hover:text-slate-200'}`}
                        >
                            Register Node
                        </button>
                    </div>

                    {authError && (
                        <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-xl text-xs font-bold flex items-start gap-2.5 shadow-sm animate-fadeIn">
                            <span className="text-sm leading-none">⚠️</span>
                            <span className="leading-relaxed">{authError}</span>
                        </div>
                    )}

                    <form onSubmit={isLogin ? handleLogin : handleSignup} className="space-y-4">

                        {!isLogin && (
                            <div className="space-y-1.5 text-start">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Organization Name</label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-3.5 text-slate-500 text-xs">🏢</span>
                                    <input
                                        type="text"
                                        placeholder="Organization name..."
                                        className="w-full bg-slate-900 border border-slate-800/80 focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/5 text-white p-3 pl-10 rounded-xl text-xs outline-none transition-all placeholder:text-slate-600 font-semibold"
                                        onChange={e => setOrgName(e.target.value)}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-1.5 text-start">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                            <div className="relative flex items-center">
                                <span className="absolute left-3.5 text-slate-500 text-xs">✉️</span>
                                <input
                                    type="email"
                                    placeholder="name@company.com"
                                    className="w-full bg-slate-900 border border-slate-800/80 focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/5 text-white p-3 pl-10 rounded-xl text-xs outline-none transition-all placeholder:text-slate-600 font-semibold"
                                    onChange={e => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Password</label>
                                {/* {isLogin && (
                  <button type="button" className="text-[10px] text-slate-500 hover:text-blue-400 transition font-bold">Forgot Key?</button>
                )} */}
                            </div>
                            <div className="relative flex items-center">
                                <span className="absolute left-3.5 text-slate-500 text-xs">🔒</span>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="w-full bg-slate-900 border border-slate-800/80 focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/5 text-white p-3 pl-10 pr-10 rounded-xl text-xs outline-none transition-all placeholder:text-slate-600 font-mono tracking-wider font-semibold"
                                    onChange={e => setPassword(e.target.value)}
                                />
                                {/* UX Enhancement: Password Reveal Action Button */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 text-slate-500 hover:text-slate-300 transition text-xs font-bold px-1 py-0.5 rounded"
                                >
                                    {showPassword ? "HIDE" : "SHOW"}
                                </button>
                            </div>
                        </div>

                        {/* UX Enhancement: Remember Me Controls */}
                        {isLogin && (
                            <div className="flex items-center justify-between pt-1">
                                <label className="flex items-center gap-2 text-xs font-semibold text-slate-400 cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={e => setRememberMe(e.target.checked)}
                                        className="w-4 h-4 rounded-lg bg-slate-900 border-slate-800 text-blue-600 focus:ring-0 outline-none transition-all accent-blue-500"
                                    />
                                    <span>Keep session synchronized</span>
                                </label>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-blue-600 border border-blue-500 text-white p-3.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-blue-600/5 hover:bg-blue-500 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-all mt-3 flex justify-center items-center gap-2"
                        >
                            {isLoading ? (
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                            ) : (
                                isLogin ? 'Login' : 'Register Now'
                            )}
                        </button>
                    </form>

                    {/* Rapid Prototyping Accelerator Block */}
                    <div className="pt-4 border-t border-slate-900 text-center">
                        <button
                            type="button"
                            onClick={injectDemoCredentials}
                            className="text-[10px] font-extrabold text-slate-500 hover:text-slate-400 bg-slate-900/40 hover:bg-slate-900 border border-slate-800/80 px-3 py-1.5 rounded-lg tracking-wider uppercase transition-all"
                        >
                            ⚡ Bypass: Inject Demo Variables
                        </button>
                    </div>

                </div>
            </div>

        </div>
    );
}