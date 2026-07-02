import React, { useState, useEffect } from 'react';
import Footer from './Footer';
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from 'react-toastify';
export default function ManagerDashboard({ API_URL, token, logout }) {
    const [view, setView] = useState('dashboard');
    const [summary, setSummary] = useState({ organization_name: '', total_products: 0, total_items: 0, low_stock_items: [] });
    const [products, setProducts] = useState([]);
    const [globalThreshold, setGlobalThreshold] = useState(5);
    const [search, setSearch] = useState('');

    // Modal Control States
    const [modalOpen, setModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formFields, setFormFields] = useState({ name: '', sku: '', description: '', quantity: 0, cost_price: 0, selling_price: 0, low_stock_threshold: '' });
    const [confirmingId, setConfirmingId] = useState(null);
    const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };

    const fetchDashboard = () => {
        fetch(`${API_URL}/dashboard/summary`, { headers })
            .then(res => res.json()).then(data => setSummary(data)).catch(err => console.error(err));
    };

    const fetchProducts = () => {
        fetch(`${API_URL}/products`, { headers })
            .then(res => res.json()).then(data => setProducts(data)).catch(err => console.error(err));
    };

    const fetchSettings = () => {
        fetch(`${API_URL}/settings`, { headers })
            .then(res => res.json()).then(data => setGlobalThreshold(data.default_low_stock_threshold)).catch(err => console.error(err));
    };

    useEffect(() => {
        fetchDashboard();
        fetchProducts();
        fetchSettings();
    }, []);

    const handleSaveProduct = async (e) => {
        e.preventDefault();
        const method = editingProduct ? 'PUT' : 'POST';
        const url = editingProduct ? `${API_URL}/products/${editingProduct.id}` : `${API_URL}/products`;

        const bodyData = {
            ...formFields,
            quantity: parseInt(formFields.quantity) || 0,
            cost_price: parseFloat(formFields.cost_price) || 0,
            selling_price: parseFloat(formFields.selling_price) || 0,
            low_stock_threshold: formFields.low_stock_threshold ? parseInt(formFields.low_stock_threshold) : null
        };

        const res = await fetch(url, { method, headers, body: JSON.stringify(bodyData) });
        if (res.ok) {
            setModalOpen(false);
            fetchProducts();
            fetchDashboard();
        } else {
            const d = await res.json(); alert(d.detail || 'Configuration error runtime occurred.');
        }
    };


    const [activeConfirmId, setActiveConfirmId] = useState(null);

    const handleDeleteProduct = async (id) => {
        console.log("this is the id", id)

        await fetch(`${API_URL}/products/${id}`, { method: 'DELETE', headers });
        fetchProducts();
        fetchDashboard();
        toast.success('Deleted!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: false,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });


    };
    const executeDelete = async (id) => {
        setActiveConfirmId(null);
        await handleDeleteProduct(id);
    };


    const handleUpdateSettings = async (e) => {
        e.preventDefault();
        await fetch(`${API_URL}/settings`, { method: 'PUT', headers, body: JSON.stringify({ default_low_stock_threshold: globalThreshold }) });
        // alert("Global parameters updated securely.");
        
        fetchDashboard();
                toast.success('Global parameters updated securely', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: false,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
    };

    return (
        <div className="flex flex-col min-h-screen w-full bg-slate-950 text-slate-100 font-sans antialiased selection:bg-blue-500/30">
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover={false}
                theme="dark"
                transition={Bounce}
            />

            {/* GLOBAL HUB MATRIX WIREFRAME */}
            <div className="flex flex-col md:flex-row flex-1 overflow-hidden">

                {/* SIDEBAR NAVIGATION SYSTEM */}
                <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800/80 p-4 md:p-5 flex flex-col md:justify-between flex-shrink-0 relative z-20 shadow-2xl gap-4 md:gap-0">
                    <div className="space-y-4 md:space-y-7">
                        <div className="px-2 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-stretch gap-2">
                            <div className="flex items-center gap-2.5 text-blue-400 font-black text-lg md:text-xl tracking-tight">
                                <span className="p-1.5 md:p-2 bg-blue-500/10 rounded-xl border border-blue-500/20 text-md shadow-inner">📦</span>
                                <span>StockFlow</span>
                            </div>
                            <div className="flex items-center gap-2 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800 max-w-[180px] sm:max-w-full overflow-hidden">
                                <span className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                                <span className="text-[11px] font-bold tracking-wide text-slate-400 truncate uppercase">{summary.organization_name || 'Syncing cluster...'}</span>
                            </div>
                        </div>

                        <nav className="grid grid-cols-3 md:flex md:flex-col gap-1 md:space-y-1">
                            <button onClick={() => setView('dashboard')} className={`flex items-center justify-center md:justify-start gap-2 md:gap-3 px-2 md:px-3.5 py-2 md:py-2.5 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all ${view === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}>
                                <span className="text-sm">📊</span> <span className="hidden sm:inline md:inline">Overview</span>
                            </button>
                            <button onClick={() => setView('products')} className={`flex items-center justify-center md:justify-start gap-2 md:gap-3 px-2 md:px-3.5 py-2 md:py-2.5 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all ${view === 'products' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}>
                                <span className="text-sm">📦</span> <span className="hidden sm:inline md:inline">Products</span>
                            </button>
                            <button onClick={() => setView('settings')} className={`flex items-center justify-center md:justify-start gap-2 md:gap-3 px-2 md:px-3.5 py-2 md:py-2.5 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all ${view === 'settings' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}>
                                <span className="text-sm">⚙️</span> <span className="hidden sm:inline md:inline">Settings</span>
                            </button>
                        </nav>
                    </div>

                    <button onClick={logout} className="w-full hidden md:flex items-center gap-3 px-3.5 py-2.5 text-rose-400 hover:bg-rose-500/10 font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-transparent hover:border-rose-500/10">
                        <span>🚪</span>Log Out
                    </button>
                </aside>

                {/* APPLICATION CONTROLLER WORKSPACE CONTAINER */}
                <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-950/40 relative">

                    {/* VIEW: OVERVIEW TELEMETRY */}
                    {view === 'dashboard' && (
                        <div className="space-y-6 md:space-y-8 max-w-7xl mx-auto">
                            <div>
                                <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">System Telemetry Matrix</h2>
                                <p className="text-xs text-slate-400 mt-1">Real-time database volume analysis and exception registers.</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                                <div className="bg-slate-900/60 backdrop-blur-md p-5 md:p-6 rounded-2xl border border-slate-800 flex items-center gap-4 md:gap-5 shadow-sm">
                                    <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl font-bold border border-blue-500/20 text-xl">🔢</div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total number of products</p>
                                        <p className="text-2xl md:text-3xl font-black text-white mt-1 font-mono">{summary.total_products}</p>
                                    </div>
                                </div>
                                <div className="bg-slate-900/60 backdrop-blur-md p-5 md:p-6 rounded-2xl border border-slate-800 flex items-center gap-4 md:gap-5 shadow-sm">
                                    <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl font-bold border border-indigo-500/20 text-xl">🧮</div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Unit Storage Allocations</p>
                                        <p className="text-2xl md:text-3xl font-black text-white mt-1 font-mono">{summary.total_items}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Exception Register Table */}
                            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                                <div className="px-4 md:px-6 py-4 border-b border-slate-800 bg-slate-900/40 flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-widest">
                                        <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse flex-shrink-0 shadow-[0_0_8px_rgba(244,63,94,0.6)]"></span>
                                        <span className="truncate">Low stock items</span>
                                    </div>
                                    <span className="text-[10px] flex-shrink-0 font-extrabold px-2.5 py-0.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-full font-mono">{summary.low_stock_items.length} Triggered</span>
                                </div>

                                <div className="p-4 md:p-6">
                                    {summary.low_stock_items.length === 0 ? (
                                        <div className="text-center py-10 text-slate-500 text-xs font-medium tracking-wide flex flex-col items-center gap-2">
                                            <span>🎉</span> All parameters operating safely within normal thresholds.
                                        </div>
                                    ) : (
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left border-collapse min-w-[500px]">
                                                <thead>
                                                    <tr className="border-b border-slate-800 text-slate-500 font-bold text-[10px] uppercase tracking-widest">
                                                        <th className="pb-3 font-semibold">Product Name</th>
                                                        <th className="pb-3 font-semibold">SKU Reference</th>
                                                        <th className="pb-3 text-right font-semibold">Quantity on Hand	</th>
                                                        <th className="pb-3 text-right font-semibold">Threshold Boundary</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-800/50 text-xs font-semibold">
                                                    {summary.low_stock_items.map((item, idx) => (
                                                        <tr key={idx} className="text-slate-300 hover:bg-slate-800/30 transition-all">
                                                            <td className="py-3.5 font-bold text-white">{item.name}</td>
                                                            <td className="py-3.5 font-mono text-xs text-slate-500">{item.sku}</td>
                                                            <td className="py-3.5 text-right text-rose-400 font-extrabold font-mono">{item.quantity} units</td>
                                                            <td className="py-3.5 text-right text-slate-500 font-mono">{item.threshold}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* VIEW: Global Default Low Stock Threshold */}
                    {view === 'products' && (
                        <div className="space-y-6 max-w-7xl mx-auto">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">System Data Catalog Ledger</h2>
                                    <p className="text-xs text-slate-400 mt-1">High-density data matrix representing cluster memory nodes.</p>
                                </div>
                                <button onClick={() => { setEditingProduct(null); setFormFields({ name: '', sku: '', description: '', quantity: 0, cost_price: 0, selling_price: 0, low_stock_threshold: '' }); setModalOpen(true); }} className="bg-blue-600 text-white px-4 py-2.5 sm:px-4.5 rounded-xl shadow-lg shadow-blue-600/10 hover:bg-blue-500 transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 w-full sm:w-auto border border-blue-500">
                                    <span>+</span> Create New Product Record
                                </button>
                            </div>

                            {/* Filter and Utility Actions Control Strip */}
                            <div className="flex items-center bg-slate-900 border border-slate-800/80 rounded-xl px-3.5 w-full sm:max-w-md focus-within:border-blue-500/50 focus-within:ring-4 focus-within:ring-blue-500/5 transition-all shadow-inner">
                                <span className="text-slate-500 text-xs mr-2.5">🔍</span>
                                <input type="text" placeholder="Filter memory arrays via Name or SKU identification query..." className="w-full py-3 text-xs bg-transparent text-white placeholder:text-slate-600 outline-none font-medium" value={search} onChange={e => setSearch(e.target.value)} />
                            </div>

                            {/* Data Table Grid Structure */}
                            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse min-w-[700px]">
                                        <thead className="bg-slate-950 text-slate-500 font-bold text-[10px] uppercase tracking-widest border-b border-slate-800">
                                            <tr>
                                                <th className="p-4 font-bold">Product Name</th>
                                                <th className="p-4 font-bold">SKU </th>
                                                <th className="p-4 text-right font-bold">Qty Available</th>
                                                <th className="p-4 text-right font-bold">Cost Price</th>
                                                <th className="p-4 text-right font-bold">Selling Price</th>
                                                <th className="p-4 text-center font-bold">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-xs divide-y divide-slate-800/60 font-semibold bg-slate-900/40">
                                            {products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())).map(p => (
                                                <tr key={p.id} className="hover:bg-slate-800/30 transition-all text-slate-300 group">
                                                    <td className="p-4 font-bold text-white group-hover:text-blue-400 transition-colors">{p.name}</td>
                                                    <td className="p-4 font-mono text-[11px] text-slate-500">{p.sku}</td>
                                                    <td className="p-4 text-right font-mono font-bold text-white">{p.quantity}</td>
                                                    <td className="p-4 text-right font-mono text-slate-400">₹{p.cost_price?.toFixed(2) || '0.00'}</td>
                                                    <td className="p-4 text-right font-mono text-emerald-400 font-bold">₹{p.selling_price?.toFixed(2) || '0.00'}</td>
                                                    <td className="p-4 text-center space-x-4 text-[10px] font-bold uppercase tracking-wider flex">
                                                        <span className="flex flex-col items-center justify-center px-6 py-2 border border-black rounded-full transition-all duration-200 bg-slate-800/40 hover:bg-black hover:text-white hover:shadow-md cursor-pointer">

                                                            <button className="text-blue-400 hover:text-blue-300 transition  " onClick={() => { setEditingProduct(p); setFormFields(p); setModalOpen(true); }}>Modify</button>
                                                        </span>
                                                        <span className=' flex-col items-center justify-center px-6 py-2 border border-black rounded-full transition-all duration-200 bg-slate-800/40 hover:bg-black hover:text-white hover:shadow-md cursor-pointer'>


                                                            {/* <button className="text-rose-400 hover:text-rose-300 transition cursor-pointer" onClick={() => handleDeleteProduct(p.id)}>DELETE</button> */}
                                                            <div className="inline-block relative">

                                                                {/* Delete Trigger Button */}
                                                                <button
                                                                    onClick={() => setActiveConfirmId(activeConfirmId === p.id ? null : p.id)}
                                                                    className="inline-fle text-rose-400 hover:text-rose-300 transition ">
                                                                    DELETE
                                                                </button>


                                                                {activeConfirmId === p.id && (
                                                                    <>

                                                                        <div className="fixed inset-0 z-10" onClick={() => setActiveConfirmId(null)} />

                                                                        {/* Dialog Box */}
                                                                        <div className="absolute right-0 bottom-full mb-2 z-20 w-48 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900 text-left">
                                                                            <p className="text-xs font-medium text-slate-900 dark:text-slate-100">
                                                                                Delete conformation?
                                                                            </p>
                                                                            <div className="mt-3 flex justify-end gap-2">
                                                                                <button
                                                                                    onClick={() => setActiveConfirmId(null)}
                                                                                    className="rounded-md px-2.5 py-1 text-[11px] font-medium text-slate-500 hover:bg-slate-100"
                                                                                >
                                                                                    Cancel
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => executeDelete(p.id)}
                                                                                    className="rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-black hover:bg-rose-500"
                                                                                >
                                                                                    Confirm
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    </>
                                                                )}

                                                            </div>

                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* VIEW: NODE PREFERENCES */}
                    {view === 'settings' && (
                        <div className="bg-slate-900 p-5 md:p-6 rounded-2xl border border-slate-800 max-w-xl space-y-6 shadow-2xl mx-auto mt-4">
                            <div>
                                <h2 className="text-lg md:text-xl font-black text-white tracking-tight">Global Default Low Stock Threshold</h2>
                                <p className="text-xs text-slate-400 mt-1">Configure automated telemetry boundaries and processing metrics.</p>
                            </div>

                            <form onSubmit={handleUpdateSettings} className="space-y-4 border-t border-slate-800 pt-5">
                                <div className="space-y-2">
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fallback Boundary Threshold Value</label>
                                    <input type="number" className="w-full sm:max-w-xs bg-slate-950 border border-slate-800 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 text-white p-3 rounded-xl text-xs outline-none font-mono" value={globalThreshold} onChange={e => setGlobalThreshold(parseInt(e.target.value) || 0)} />
                                    <p className="text-[11px] text-slate-500 leading-relaxed mt-1.5">Determines the point at which system alarms are raised if individual product templates omit custom definitions.</p>
                                </div>
                                <button type="submit" className="w-full sm:w-auto bg-blue-600 border border-blue-500 text-white px-4.5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-blue-500 transition shadow-lg mt-2">
                                    Commit State Change
                                </button>
                            </form>
                        </div>
                    )}
                </main>
            </div>

            {/* REUSABLE CONSOLE FORM OVERLAY MODAL */}
            {modalOpen && (
                <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 max-w-md w-full shadow-2xl space-y-5 my-auto max-h-[90vh] overflow-y-auto animate-scaleUp">
                        <div>
                            <h3 className="text-md font-bold text-white uppercase tracking-widest">{editingProduct ? 'Modify Product Block' : 'Instantiate Ledger Entity'}</h3>
                            <p className="text-[11px] text-slate-500 mt-1">Mutate underlying parameter fields inside SQL constraints layer.</p>
                        </div>

                        <form onSubmit={handleSaveProduct} className="space-y-4">
                            <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Product Name *</label>
                                <input type="text" required className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500/50 text-white p-2.5 rounded-xl text-xs outline-none transition-all font-semibold" value={formFields.name} onChange={e => setFormFields({ ...formFields, name: e.target.value })} />
                            </div>
                            <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">SKU Unique Identifier Hash *</label>
                                <input type="text" required className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500/50 text-white p-2.5 rounded-xl text-xs outline-none font-mono transition-all" value={formFields.sku} onChange={e => setFormFields({ ...formFields, sku: e.target.value })} />
                            </div>
                            <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quantity on Hand</label>
                                <input type="number" className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500/50 text-white p-2.5 rounded-xl text-xs outline-none font-mono transition-all" value={formFields.quantity} onChange={e => setFormFields({ ...formFields, quantity: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cost Price (₹)</label>
                                    <input type="number" step="0.01" className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500/50 text-white p-2.5 rounded-xl text-xs outline-none font-mono transition-all" value={formFields.cost_price} onChange={e => setFormFields({ ...formFields, cost_price: e.target.value })} />
                                </div>
                                <div className="space-y-1">
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Selling Price (₹)</label>
                                    <input type="number" step="0.01" className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500/50 text-white p-2.5 rounded-xl text-xs outline-none font-mono transition-all" value={formFields.selling_price} onChange={e => setFormFields({ ...formFields, selling_price: e.target.value })} />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Low Stock Threshold</label>
                                <input type="number" placeholder={`Cluster Global Fallback Baseline (${globalThreshold})`} className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500/50 text-white p-2.5 rounded-xl text-xs outline-none font-mono transition-all placeholder:text-slate-700" value={formFields.low_stock_threshold || ''} onChange={e => setFormFields({ ...formFields, low_stock_threshold: e.target.value })} />
                            </div>

                            <div className="flex justify-end space-x-2 pt-4 border-t border-slate-800">
                                <button type="button" className="px-4 py-2 border border-slate-800 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-400 hover:bg-slate-800" onClick={() => setModalOpen(false)}>Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg hover:bg-blue-500">commit</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <footer

            />
            <Footer
                API_URL={API_URL}
                organizationName={summary.organization_name}
            />
        </div>
    );
}









