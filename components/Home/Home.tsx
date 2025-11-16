"use client"
import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingCart, Home, FileText, Layers } from "lucide-react";
import { motion } from "framer-motion";

// Home page component for R-A-P-D Land Records Portal
// Next.js + TailwindCSS + TypeScript

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-md bg-emerald-600 text-white p-2 shadow">
              <Home size={20} />
            </div>
            <div>
              <h1 className="text-lg font-semibold leading-tight">R-A-P-D Land Records</h1>
              <p className="text-sm text-slate-500">Manage Purchase & Sales — organized by Ropani·Aana·Paisa·Dam</p>
            </div>
          </div>

          <nav className="flex items-center gap-3">
            <Link href="#" className="text-sm text-slate-600 hover:text-slate-900">Dashboard</Link>
            <Link href="#" className="text-sm text-slate-600 hover:text-slate-900">Reports</Link>
            <button
              aria-label="Create new record"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white text-sm px-3 py-2 rounded-md shadow hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              <FileText size={16} /> New Record
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="md:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-semibold">What do you want to do?</h2>
                <p className="text-slate-500 mt-1">Quick actions for Purchase and Sales. Keyboard accessible, mobile-friendly.</p>
              </div>
              <div className="hidden md:flex items-center gap-3">
                <span className="text-xs text-slate-500">Tip:</span>
                <kbd className="bg-slate-100 border rounded px-2 py-1 text-xs">P</kbd>
                <span className="text-xs text-slate-400">= Purchase</span>
                <kbd className="bg-slate-100 border rounded px-2 py-1 text-xs">S</kbd>
                <span className="text-xs text-slate-400">= Sales</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Purchase Card */}
              <motion.div
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-emerald-50 border border-emerald-100 rounded-lg p-5 flex flex-col justify-between"
                role="region"
                aria-labelledby="purchase-title"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-md bg-emerald-100 text-emerald-700">
                        <ShoppingCart size={20} />
                      </div>
                      <div>
                        <h3 id="purchase-title" className="text-lg font-medium">Purchase</h3>
                        <p className="text-sm text-slate-500">Record new land purchases with R-A-P-D measurements and costs.</p>
                      </div>
                    </div>

                    <div className="text-sm text-slate-400">Secure · Auditable</div>
                  </div>

                  <ul className="mt-4 text-sm space-y-2 text-slate-600">
                    <li>• Enter Ropani·Aana·Paisa·Dam and auto-convert to Aana/Sq.ft</li>
                    <li>• Add Purchase Price, Registration & Legal fees</li>
                    <li>• Upload registration documents</li>
                  </ul>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <Link
                    href="/purchase/new"
                    className="ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-600 text-white text-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                    aria-label="Create new purchase record"
                  >
                    Start Purchase <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>

              {/* Sales Card */}
              <motion.div
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-amber-50 border border-amber-100 rounded-lg p-5 flex flex-col justify-between"
                role="region"
                aria-labelledby="sales-title"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-md bg-amber-100 text-amber-700">
                        <Layers size={20} />
                      </div>
                      <div>
                        <h3 id="sales-title" className="text-lg font-medium">Sales</h3>
                        <p className="text-sm text-slate-500">Record land sales, transfer of ownership, and closing costs.</p>
                      </div>
                    </div>

                    <div className="text-sm text-slate-400">Track · Audit</div>
                  </div>

                  <ul className="mt-4 text-sm space-y-2 text-slate-600">
                    <li>• Record buyer details and sale consideration</li>
                    <li>• Auto-calculate remaining area & tax implications</li>
                    <li>• Generate printable transfer summary</li>
                  </ul>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <Link
                    href="/sales/new"
                    className="ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-md bg-amber-600 text-white text-sm hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-300"
                    aria-label="Create new sales record"
                  >
                    Start Sale <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Quick search / filter */}
            <div className="mt-6 border-t pt-5">
              <form className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="search" className="sr-only">Search records</label>
                <input
                  id="search"
                  type="search"
                  className="flex-1 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  placeholder="Search by owner, plot no., or location..."
                />
                <select className="w-40 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200">
                  <option>All</option>
                  <option>Purchase</option>
                  <option>Sales</option>
                </select>
                <button type="submit" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-slate-800 text-white">
                  Search
                </button>
              </form>
            </div>
          </section>

          <aside className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm text-slate-500">Summary</h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Properties (Total)</div>
                  <div className="text-lg font-semibold">42</div>
                </div>
                <div className="text-sm text-slate-500">Updated today</div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Pending Registrations</div>
                  <div className="text-lg font-semibold">3</div>
                </div>
                <div className="text-sm text-slate-500">Need signatures</div>
              </div>

              <div className="mt-4 border-t pt-4">
                <h4 className="text-xs text-slate-500">Quick actions</h4>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link href="/reports" className="text-sm text-slate-700 px-3 py-2 border rounded-md text-center">Reports</Link>
                  <Link href="/documents" className="text-sm text-slate-700 px-3 py-2 border rounded-md text-center">Documents</Link>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Footer small */}
        <div className="mt-8 text-center text-xs text-slate-400">© {new Date().getFullYear()} R-A-P-D Records — Built with accessibility & simplicity in mind.</div>
      </main>
    </div>
  );
}
