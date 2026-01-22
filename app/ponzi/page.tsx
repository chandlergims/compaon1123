export default function PonziPage() {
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

      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-2xl font-bold text-white mb-3">Shareholder Dividends</h1>
            <p className="text-gray-500 text-xs">Automated returns powered by Snowball Technology</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-16 mb-20">
            <div>
              <h2 className="text-sm font-semibold text-white mb-4">The Mechanism</h2>
              <p className="text-gray-400 text-xs leading-relaxed">
                COMPANY integrates Snowball technology with the BONK trading pair to create an automated dividend system. Every trade generates fees that are distributed directly to token holders. No manual claims, no delays.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white mb-4">Why Bonk?</h2>
              <p className="text-gray-400 text-xs leading-relaxed">
                COMPANY originated on Bonk. The ecosystem has matured with deep liquidity and infrastructure that supports sophisticated on-chain mechanisms. The COMPANY/BONK pair is the engine powering shareholder returns.
              </p>
            </div>
          </div>

        <div className="mb-20">
          <h2 className="text-sm font-semibold text-white mb-10 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-gray-600 font-mono text-sm mb-3">01</div>
              <p className="text-gray-400 text-xs leading-relaxed">Trading fees collected from COMPANY/BONK pair</p>
            </div>
            <div>
              <div className="text-gray-600 font-mono text-sm mb-3">02</div>
              <p className="text-gray-400 text-xs leading-relaxed">Snowball routes fees to dividend pool automatically</p>
            </div>
            <div>
              <div className="text-gray-600 font-mono text-sm mb-3">03</div>
              <p className="text-gray-400 text-xs leading-relaxed">Shareholders earn proportional rewards passively</p>
            </div>
          </div>
        </div>

          <div className="border-l-2 border-green-700 pl-6 mb-16">
            <h2 className="text-sm font-semibold text-white mb-4">Transparent Returns</h2>
            <p className="text-gray-400 text-xs leading-relaxed mb-3">
              Every dividend payment is recorded on-chain. Every transaction is public. No hidden mechanisms, no secret allocations, no insider advantages.
            </p>
            <p className="text-gray-300 text-xs leading-relaxed">
              If COMPANY reaches $1 billion, every shareholder will have participated with full visibility into how value was created and distributed.
            </p>
          </div>

          <div className="text-center pt-8 border-t border-gray-800/30">
            <p className="text-gray-500 text-xs mb-2">Is it a Ponzi?</p>
            <p className="text-gray-400 text-xs italic">Only if transparent, market-driven value creation is a scam.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
