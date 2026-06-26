export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Blue Glow */}
      <div className="absolute right-20 top-10 h-72 w-72 rounded-full bg-blue-300/30 blur-[120px]" />

      {/* Yellow Glow */}
      <div className="absolute left-20 top-80 h-72 w-72 rounded-full bg-yellow-300/30 blur-[120px]" />

      <div className="mx-auto grid min-h-[750px] max-w-7xl grid-cols-1 items-center gap-10 px-6 py-10 lg:grid-cols-2">
        {/* Left Side */}
        <div>
          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
            Make The Best
            <br />
            Financial Decisions
          </h1>

          <p className="mb-8 max-w-lg text-gray-500">
            Cum et convallis risus placerat aliquam,
            nunc. Scelerisque aliquet faucibus tincidunt.
          </p>

          <div className="mb-12 flex gap-4">
            <button className="rounded-lg bg-black px-6 py-4 text-white">
              Get Started
            </button>

            <button className="font-semibold">
              ▶ Watch Video
            </button>
          </div>

          {/* Banner Image Placeholder */}
          <img
            src="/images/banner-card.png"
            alt="banner"
            className="w-full max-w-md"
          />
        </div>

        {/* Right Side */}
        <div className="relative flex h-[650px] items-center justify-center">
          {/* Circles */}
          <div className="absolute h-[350px] w-[350px] rounded-full border border-gray-300" />
          <div className="absolute h-[450px] w-[450px] rounded-full border border-gray-300" />
          <div className="absolute h-[550px] w-[550px] rounded-full border border-gray-300" />

          {/* Phone 1 */}
          <img
            src="/images/phone.png"
            alt="phone"
            className="absolute left-0 top-32 w-52 -rotate-12"
          />

          {/* Phone 2 */}
          <img
            src="/images/phone.png"
            alt="phone"
            className="absolute top-0 w-64"
          />

          {/* Phone 3 */}
          <img
            src="/images/phone.png"
            alt="phone"
            className="absolute right-0 top-32 w-52 rotate-12"
          />
        </div>
      </div>
    </section>
  );
}