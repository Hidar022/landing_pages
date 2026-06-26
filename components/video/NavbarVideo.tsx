export default function NavbarVideo() {
  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/images/video/logo.png"
            alt="logo"
            className="h-8 w-8"
          />

          <h2 className="text-2xl font-bold">
            uifry
          </h2>
        </div>

        {/* Navigation */}
        <nav className="hidden md:block">
          <ul className="flex gap-8 text-sm font-medium">
            <li>About Us</li>
            <li>Pricing</li>
            <li>Templates</li>
            <li>Blog</li>
          </ul>
        </nav>

        {/* CTA */}
        <button className="rounded-lg bg-[#FF6B6B] px-5 py-3 text-sm font-semibold text-white">
          SIGN UP
        </button>

      </div>
    </header>
  );
}