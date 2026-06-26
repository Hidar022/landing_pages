export default function Templates() {
  return (
    <section className="py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 text-center">

          <h2 className="mb-4 text-5xl font-bold">
            Thousands Of Templates
          </h2>

          <div className="flex justify-center gap-4 text-sm">

            <button className="rounded-full bg-blue-600 px-4 py-2 text-white">
              Recommended
            </button>

            <button>Education</button>
            <button>Travel</button>
            <button>Marketing</button>
            <button>Business</button>

          </div>

        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">

          <img
            src="/images/video/template-1.jpg"
            alt=""
            className="rounded-2xl"
          />

          <img
            src="/images/video/template-2.jpg"
            alt=""
            className="rounded-2xl"
          />

          <img
            src="/images/video/template-3.jpg"
            alt=""
            className="rounded-2xl"
          />

          <img
            src="/images/video/template-4.jpg"
            alt=""
            className="rounded-2xl"
          />

          <img
            src="/images/video/template-5.jpg"
            alt=""
            className="rounded-2xl"
          />

        </div>

        <div className="mt-12 text-center">

          <button className="rounded-lg bg-[#FF6B6B] px-6 py-3 text-white">
            CREATE A VIDEO
          </button>

        </div>

      </div>

    </section>
  );
}