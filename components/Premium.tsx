export default function Premium() {
  return (
    <section className="relative py-24">
      {/* Background Glow */}
      <div className="absolute right-20 top-20 h-60 w-60 rounded-full bg-blue-300/30 blur-[100px]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left Phone */}
        <div className="relative flex justify-center">
          <div className="absolute h-[350px] w-[350px] rounded-full border border-gray-300" />
          <div className="absolute h-[450px] w-[450px] rounded-full border border-gray-300" />

          <img
            src="/images/phone.png"
            alt="premium phone"
            className="relative z-10 w-72 rounded-lg"
          />
        </div>

        {/* Content */}
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-500">
            Features
          </p>

          <h2 className="mb-8 text-5xl font-bold">
            Uifry Premium
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="mb-2 text-xl font-semibold">
                Budgeting Intervals
              </h3>

              <p className="text-gray-500">
                Keep track of spending habits and improve
                financial planning with detailed budgeting
                intervals.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-semibold">
                Budgeting Tools
              </h3>

              <p className="text-gray-500">
                Monitor expenses and manage transactions
                through a clean and simple interface.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-semibold">
                Budgeting Reports
              </h3>

              <p className="text-gray-500">
                Generate reports that help users understand
                spending trends and financial goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}