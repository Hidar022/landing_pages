export default function Navbar() {
  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/images/logo.png"
            alt="logo"
            className="h-8 w-8"
          />
          <h2 className="text-2xl font-bold">uifry</h2>
        </div>

        {/* Navigation */}
        <nav className="hidden md:block">
          <ul className="flex gap-8">
            <li>
              <a href="#" className="font-medium text-blue-500">
                Home
              </a>
            </li>

            <li>
              <a href="#">About Us</a>
            </li>

            <li>
              <a href="#">Pricing</a>
            </li>

            <li>
              <a href="#">Features</a>
            </li>
          </ul>
        </nav>

        {/* Download Button */}
        <button className="rounded-lg bg-black px-6 py-3 text-white transition hover:opacity-90">
          Download
        </button>
      </div>
    </header>
  );
}