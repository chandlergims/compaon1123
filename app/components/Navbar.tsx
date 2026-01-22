export default function Navbar() {
  return (
    <nav className="bg-[#0d0d0df2] border-b border-gray-800/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-14">
          <div className="flex space-x-10 text-xs uppercase tracking-wider">
            <a href="/" className="text-gray-400 hover:text-white transition-colors">
              Home
            </a>
            <a href="/ponzi" className="text-gray-400 hover:text-white transition-colors">
              Ponzi
            </a>
            <a href="/founder" className="text-gray-400 hover:text-white transition-colors">
              Founder
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
