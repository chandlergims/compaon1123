export default function RoadmapPage() {
  return (
    <main className="min-h-screen bg-[#0d0d0df2] py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-white mb-16 text-center">Execution Roadmap</h1>
        
        <div className="space-y-12">
          {/* Q1 2025 */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-green-400 text-sm">✓</span>
              <h2 className="text-white font-semibold text-sm">Q1 2025</h2>
            </div>
            <div className="pl-6 space-y-1.5 text-gray-400 text-xs">
              <p>Token launched on-chain</p>
              <p>Narrative deployment initiated</p>
              <p>Community foundation established</p>
              <p>Treasury structure defined</p>
            </div>
          </div>

          {/* Q2 2025 */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-gray-400 text-sm">⟳</span>
              <h2 className="text-white font-semibold text-sm">Q2 2025</h2>
            </div>
            <div className="pl-6 space-y-1.5 text-gray-400 text-xs">
              <p>Community governance activation</p>
              <p>Shareholder voting mechanisms</p>
              <p>Treasury transparency dashboard</p>
              <p>First governance proposals</p>
            </div>
          </div>

          {/* Q3 2025 */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-sm">◷</span>
              <h2 className="text-white font-semibold text-sm">Q3 2025</h2>
            </div>
            <div className="pl-6 space-y-1.5 text-gray-400 text-xs">
              <p>Market expansion initiatives</p>
              <p>Strategic partnerships</p>
              <p>Enhanced liquidity programs</p>
              <p>Corporate narrative scaling</p>
            </div>
          </div>

          {/* Q4 2025 */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-sm">◷</span>
              <h2 className="text-white font-semibold text-sm">Q4 2025</h2>
            </div>
            <div className="pl-6 space-y-1.5 text-gray-400 text-xs">
              <p>Full decentralization achieved</p>
              <p>Autonomous treasury operations</p>
              <p>Market-driven evolution</p>
              <p>Survival or domination (TBD)</p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center space-y-2">
          <p className="text-gray-500 text-xs">This roadmap is adaptive.</p>
          <p className="text-gray-400 text-[10px]">
            Shareholders can propose changes. Markets will decide execution.
          </p>
        </div>
      </div>
    </main>
  );
}
