export default function Footer() {
  return (
    <footer className="border-t py-16">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">

          {/* Logo */}
          <div>
            <h2 className="mb-4 text-3xl font-bold">
              uifry
            </h2>

            <p className="mb-2">
              help@uifry.com
            </p>

            <p>
              +1 234 567 890
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 font-bold">
              Links
            </h3>

            <ul className="space-y-3">
              <li>Home</li>
              <li>About Us</li>
              <li>Booking</li>
              <li>Blog</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 font-bold">
              Legal
            </h3>

            <ul className="space-y-3">
              <li>Terms Of Use</li>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
            </ul>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 font-bold">
              Product
            </h3>

            <ul className="space-y-3">
              <li>Take Tour</li>
              <li>Live Chat</li>
              <li>Reviews</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 font-bold">
              Newsletter
            </h3>

            <p className="mb-4 text-sm text-gray-500">
              Stay Up To Date
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-l-lg border p-3"
              />

              <button className="rounded-r-lg bg-black px-4 text-white">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t pt-8 text-center text-sm text-gray-500">
          Copyright 2025 Uifry. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}