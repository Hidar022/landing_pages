export default function FooterVideo() {
  return (
    <footer className="bg-[#1B153C] text-white">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">

          <div>
            <h2 className="mb-4 text-3xl font-bold">
              uifry
            </h2>

            <p className="mb-2">
              hello@uifry.com
            </p>

            <p>
              +123 456 789
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              Links
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Home</li>
              <li>About Us</li>
              <li>Templates</li>
              <li>Blog</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              Legal
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Terms</li>
              <li>Privacy</li>
              <li>Cookies</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              Product
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Templates</li>
              <li>Effects</li>
              <li>Resources</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              Newsletter
            </h3>

            <div className="flex">

              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-l-lg px-4 py-3 text-black outline-none"
              />

              <button className="rounded-r-lg bg-[#FF6B6B] px-4">
                Send
              </button>

            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-400">
          Copyright © 2025 Uifry. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}