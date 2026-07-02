import React from 'react';

export default function Footer({ API_URL, organizationName }) {
  return (

<footer className="mt-auto w-full border-t border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
    
    {/* <!-- Left: Brand & Environment Context --> */}
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
      <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
        StockFlow
      </span>
      <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
        v0.1-mvp
      </span>
      {/* <!-- Live Status Indicator --> */}
      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-100 dark:ring-emerald-950"></span>
        All right are reserved
      </span>
    </div>

    {/* <!-- Right: Utility Links & Legal --> */}
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
      <nav className="flex gap-x-4">
        <a href="#docs" className="transition-colors hover:text-slate-900 dark:hover:text-white">Documentation</a>
        <a href="#support" className="transition-colors hover:text-slate-900 dark:hover:text-white">Support</a>
        <a href="#privacy" className="transition-colors hover:text-slate-900 dark:hover:text-white">Privacy Policy</a>
      </nav>
      <span className="hidden h-4 w-px bg-slate-200 dark:bg-slate-800 sm:block" aria-hidden="true"></span>
      <p className="text-center">
        &copy; 2026 StockFlow Inc.
      </p>
    </div>

  </div>
</footer>
  );
}