export default function Cta() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-black px-10 py-16 text-white">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          
          <div>
            <h2 className="mb-6 text-5xl font-bold">
              Ready To Get Started?
            </h2>

            <p className="mb-8 text-gray-300">
              Risus habitant leo egestas mauris diam eget
              morbi tempus vulputate.
            </p>

            <button className="rounded-lg bg-white px-6 py-3 text-black font-semibold">
              Download App
            </button>
          </div>

          <div className="flex justify-center">
            <img
              src="/images/cta-phones.png"
              alt="phones"
              className="max-w-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}