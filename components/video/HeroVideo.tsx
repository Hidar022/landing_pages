export default function HeroVideo() {
  return (
    <section className="py-12">

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div>

          <h1 className="mb-6 text-5xl font-bold leading-tight lg:text-7xl">
            Edit Your
            <br />
            Videos Unique
            <br />
            Emotions
          </h1>

          <p className="mb-8 max-w-md text-gray-500">
            Create videos easily using templates,
            stock footage and creative tools.
          </p>

          <div className="flex gap-4">

            <button className="rounded-lg bg-[#FF6B6B] px-6 py-3 font-semibold text-white">
              TRY FOR FREE
            </button>

            <button className="font-medium">
              ▶ WATCH VIDEO
            </button>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative">

          {/* Background Card */}
          <div className="rounded-[40px] bg-gradient-to-br from-pink-300 to-orange-300 p-8">

            <img
              src="/images/video/hero-main.png"
              alt="hero"
              className="mx-auto rounded-3xl"
            />

          </div>

          {/* Floating Toolbar */}
          <div
            className="
              absolute
              left-0
              top-1/2
              rounded-2xl
              bg-white
              p-4
              shadow-xl
            "
          >
            <div className="space-y-2">
              <div className="h-2 w-24 rounded bg-gray-200" />
              <div className="h-2 w-16 rounded bg-gray-200" />
              <div className="h-2 w-20 rounded bg-gray-200" />
            </div>
          </div>

          {/* Play Button */}
          <div
            className="
              absolute
              left-1/2
              top-1/2
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              bg-blue-600
              text-white
            "
          >
            ▶
          </div>

        </div>

      </div>
    </section>
  );
}