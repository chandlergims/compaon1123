"use client";

import { useState, useEffect } from "react";
import { XLogo } from "@phosphor-icons/react";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function Home() {
  const [metrics, setMetrics] = useState({
    valuation: "0",
    shareholders: "0",
    treasury: "0",
    ath: "0",
    progress: "0"
  });

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const docRef = doc(db, "metrics", "company");
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          setMetrics({
            valuation: data.valuation || "0",
            shareholders: data.shareholders || "0",
            treasury: data.treasury || "0",
            ath: data.ath || "0",
            progress: data.progress || "0"
          });
        }
      } catch (error) {
        console.error("Error fetching metrics:", error);
      }
    };

    fetchMetrics();
  }, []);
  const progressPercentage = metrics.valuation && metrics.valuation !== "0" 
    ? ((parseFloat(metrics.valuation.replace(/,/g, '')) / 1000000000) * 100).toFixed(2)
    : "0";

  return (
    <main className="min-h-screen bg-[#0d0d0df2]">
      {/* Status Banner */}
      <div className="border-b border-gray-800/30 bg-[#0d0d0df2] py-2 sticky top-14 z-40">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-6 text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
          <span>COMPANY is Public.</span>
          <span>COMPANY is Trading.</span>
          <span>COMPANY is Volatile.</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 pt-20 pb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          COMPANY
        </h1>
        <p className="text-gray-400 text-xs max-w-md text-center leading-relaxed mb-4 font-semibold">
          The First On-Chain Company Aiming for $1,000,000,000 Valuation
        </p>
        
        {/* Metrics - Small */}
        <div className="flex gap-8 mb-8 text-center">
          <div>
            <div className="text-sm font-semibold text-white">${metrics.valuation}</div>
            <div className="text-[8px] text-gray-500 uppercase tracking-wider">Valuation</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">{metrics.shareholders}</div>
            <div className="text-[8px] text-gray-500 uppercase tracking-wider">Shareholders</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">${metrics.treasury}</div>
            <div className="text-[8px] text-gray-500 uppercase tracking-wider">Treasury</div>
          </div>
        </div>

        <div className="flex gap-5 mb-12">
          <a 
            href="https://x.com/companycoin1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <XLogo size={20} weight="regular" />
          </a>
        </div>

        <div className="text-gray-400 text-xs max-w-lg text-center leading-relaxed mb-12">
          <p>COMPANY began with nothing but an idea and a contract.</p>
          <p>No offices. No venture capital. No private ownership.</p>
        </div>

        {/* Progress Bar */}
        <div className="max-w-2xl w-full px-4 mb-8">
          <div className="text-[9px] text-gray-400 mb-2 text-center">Progress to $1B… {progressPercentage}%</div>
          <div className="w-full bg-gray-800/50 h-2 rounded-full overflow-hidden">
            <div className="bg-gray-400 h-full" style={{ width: `${progressPercentage}%` }}></div>
          </div>
          <div className="flex justify-between text-[8px] text-gray-500 mt-1">
            <span>Current: ${metrics.valuation}</span>
            <span>Goal: $1,000,000,000</span>
          </div>
        </div>
      </div>

      {/* Lore Section */}
      <div className="max-w-3xl mx-auto px-4 py-16 relative">
        {/* Subtle accent elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
        <h2 className="text-xl font-bold text-white mb-8 text-center relative">What's the lore?</h2>
        <div className="space-y-8 relative">
          <div className="border-l-2 border-gray-700 pl-6">
            <h3 className="text-sm font-semibold text-white mb-3">The Original Experiment</h3>
            <p className="text-gray-400 text-xs leading-relaxed">COMPANY first launched on Bonk as a pure thought experiment: could a company exist entirely on-chain, valued by the market alone, with no assets, no revenue, no private ownership?</p>
          </div>

          <div className="border-l-2 border-gray-700 pl-6">
            <h3 className="text-sm font-semibold text-white mb-3">The $1.2M Accident</h3>
            <p className="text-gray-400 text-xs leading-relaxed">A single fat-fingered buy pushed the market cap past $20M instantly. Nothing about the project changed. But how people understood it did. The market validated the concept in real time.</p>
          </div>

          <div className="border-l-2 border-green-700 pl-6">
            <h3 className="text-sm font-semibold text-white mb-3">Version 2.0 Is Different</h3>
            <p className="text-gray-400 text-xs leading-relaxed mb-3">I'm returning to continue what I started. The first run faded not because the vision failed but because timing mattered. Bonk lost mindshare at that moment and the ecosystem was not ready for what this was meant to become. Narratives were early, infrastructure was thin, and attention moved faster than foundations could be built.</p>
            <p className="text-gray-400 text-xs leading-relaxed mb-3">That has changed. Bonk has matured and on-chain narratives are now understood. This version is deliberate and structured. The founder is registering a real LLC not to become a traditional company but to anchor the on-chain entity to reality. This is being designed to behave like a company while remaining fully on-chain with shareholder-style dividends, snowball tech fee structures, creator-fee market making, and long-term liquidity alignment built in from the start.</p>
            <p className="text-gray-300 text-xs leading-relaxed">This is not a restart. It is a continuation with intent. This time there is structure, discipline, and a clear objective. We are aiming for $1,000,000,000.</p>
          </div>

          <div className="pt-6 text-center">
            <p className="text-gray-500 text-xs mb-3">A memecoin that behaves like a company.</p>
            <p className="text-gray-500 text-xs mb-3">A company that behaves like a meme.</p>
            <p className="text-white text-xs font-semibold">Backed by nothing but belief.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800/30 py-8 mt-16">
        <div className="text-center">
          <p className="text-gray-600 text-[8px]">© 2025 COMPANY. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
