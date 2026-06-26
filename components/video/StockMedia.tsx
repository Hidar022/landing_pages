export default function StockMedia() {
  return (
    <section className="py-24">

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* LEFT IMAGE */}
        <div className="relative">

          <div className="absolute -left-10 top-10 h-72 w-72 rounded-full bg-pink-200 blur-[120px]" />

          <img
            src="/images/video/stock-photos.png"
            alt="stock"
            className="relative z-10 rounded-3xl"
          />

        </div>

        {/* RIGHT CONTENT */}
        <div>

          <h2 className="mb-6 text-5xl font-bold">
            Over A Million Royalty
            <br />
            Free Stock Media
          </h2>

          <div className="space-y-6">

            <div className="flex gap-3">
              <span>✔</span>
              <p>
                Beautiful stock images and videos
                ready to use instantly.
              </p>
            </div>

            <div className="flex gap-3">
              <span>✔</span>
              <p>
                Large music library with tracks
                for every content type.
              </p>
            </div>

            <div className="flex gap-3">
              <span>✔</span>
              <p>
                Free icons, graphics and visual
                elements included.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}