export default function Interactive() {
  return (
    <section className="bg-[#FFF7F7] py-24">

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* LEFT */}
        <div>

          <h2 className="mb-6 text-5xl font-bold leading-tight">
            Rick Easy Interactive
            <br />
            Elements
          </h2>

          <p className="mb-8 text-gray-500">
            Add engaging buttons, transitions,
            interactive widgets and powerful
            visual effects to your videos.
          </p>

          <button className="rounded-lg bg-[#FF6B6B] px-6 py-3 font-semibold text-white">
            CREATE A VIDEO
          </button>

        </div>

        {/* RIGHT */}
        <div>

          <img
            src="/images/video/interactive-card.png"
            alt="interactive"
            className="rounded-3xl shadow-xl"
          />

        </div>

      </div>

    </section>
  );
}