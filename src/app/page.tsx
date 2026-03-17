export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-900 text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/80 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="font-bold text-neutral-900">U</span>
            </div>
            <span className="text-xl font-bold">UNBNKD</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-neutral-400 hover:text-white transition-colors">Features</a>
            <a href="#didms" className="text-neutral-400 hover:text-white transition-colors">DIDMS</a>
            <a href="#how-it-works" className="text-neutral-400 hover:text-white transition-colors">How It Works</a>
            <a href="#stats" className="text-neutral-400 hover:text-white transition-colors">Stats</a>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-neutral-900 font-semibold px-5 py-2 rounded-lg transition-colors">
            Verify Identity
          </button>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-emerald-400 text-sm font-medium">Live on Mainnet</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Banking Without<br />
            <span className="text-emerald-500">Boundaries</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto mb-10">
            Access decentralized financial services anywhere in the world. 
            No identity verification, no middlemen, just pure financial freedom.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-600 text-neutral-900 font-semibold px-8 py-4 rounded-lg text-lg transition-colors">
              Get Started
            </button>
            <button className="border border-neutral-700 hover:border-neutral-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors">
              How It Works
            </button>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-6 bg-neutral-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Powerful Financial Tools</h2>
          <p className="text-neutral-400 text-center mb-16 max-w-2xl mx-auto">
            Everything you need to manage your finances, all in one decentralized platform.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-8">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Lend & Earn</h3>
              <p className="text-neutral-400">
                Supply your assets to the protocol and earn competitive APY. Your funds work for you while you sleep.
              </p>
            </div>
            <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-8">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Collateralized Loans</h3>
              <p className="text-neutral-400">
                Borrow against your crypto assets without selling. Instant approvals, no credit checks, full control.
              </p>
            </div>
            <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-8">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Yield Farming</h3>
              <p className="text-neutral-400">
                Maximize your returns with automated yield strategies. Stake, farm, and watch your portfolio grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="didms" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">DIDMS Identity Verification</h2>
              <p className="text-neutral-400 mb-8 text-lg">
                Our Decentralized Identity Management System (DIDMS) ensures secure, 
                privacy-preserving identity verification before wallet creation.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold">Secure Verification</h4>
                    <p className="text-neutral-400 text-sm">Your identity is verified through encrypted protocols</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold">Self-Sovereign Identity</h4>
                    <p className="text-neutral-400 text-sm">You control your identity data, not us</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold">Wallet Auto-Generated</h4>
                    <p className="text-neutral-400 text-sm">Once verified, your secure wallet is created automatically</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-8">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold">Start Your Journey</h3>
                <p className="text-neutral-400 text-sm mt-2">Verify your identity to get started</p>
              </div>
              <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-neutral-900 font-semibold py-4 rounded-lg transition-colors">
                Verify with DIDMS
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-6 bg-neutral-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-neutral-400 text-center mb-16 max-w-2xl mx-auto">
            Getting started with UNBNKD is simple. Verify your identity and get your wallet.
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-emerald-500">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Verify Identity</h3>
              <p className="text-neutral-400 text-sm">Submit your DID through our secure DIDMS</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-emerald-500">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Wallet Created</h3>
              <p className="text-neutral-400 text-sm">Your secure wallet is generated automatically</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-emerald-500">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Deposit Assets</h3>
              <p className="text-neutral-400 text-sm">Add funds to start earning or borrowing</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-emerald-500">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Access Services</h3>
              <p className="text-neutral-400 text-sm">Lend, borrow, and grow your wealth</p>
            </div>
          </div>
        </div>
      </section>

      <section id="stats" className="py-20 px-6 bg-neutral-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-emerald-500 mb-2">$2.4B+</div>
              <div className="text-neutral-400">Total Value Locked</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-500 mb-2">150K+</div>
              <div className="text-neutral-400">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-500 mb-2">$890M+</div>
              <div className="text-neutral-400">Interest Earned</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-500 mb-2">12+</div>
              <div className="text-neutral-400">Supported Chains</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Go Bankless?</h2>
          <p className="text-neutral-400 mb-10 max-w-2xl mx-auto">
            Join thousands of users who have already taken control of their financial future.
          </p>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-neutral-900 font-semibold px-10 py-4 rounded-lg text-lg transition-colors">
            Verify Identity
          </button>
        </div>
      </section>

      <footer className="border-t border-neutral-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="font-bold text-neutral-900">U</span>
            </div>
            <span className="text-xl font-bold">UNBNKD</span>
          </div>
          <div className="flex items-center gap-8 text-neutral-400">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">Telegram</a>
          </div>
          <div className="text-neutral-500 text-sm">
            © 2026 UNBNKD Protocol. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
