export default function Features() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl space-y-32 px-6">

        {/* Feature 1 */}
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase text-blue-500">
              Advantages
            </p>

            <h2 className="mb-6 text-5xl font-bold">
              Why Choose Uifry?
            </h2>

            <h3 className="mb-4 text-2xl font-semibold">
              Clever Notifications
            </h3>

            <p className="text-gray-500">
              Receive instant updates and insights
              regarding your finances through smart
              notifications and alerts.
            </p>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute h-[350px] w-[350px] rounded-full border border-gray-300" />

            <img
              src="/images/phone.png"
              alt="feature"
              className="relative z-10 w-72"
            />
          </div>
        </div>

        {/* Feature 2 */}
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="relative order-2 flex justify-center lg:order-1">
            <div className="absolute h-[350px] w-[350px] rounded-full border border-gray-300" />

            <img
              src="/images/phone.png"
              alt="feature"
              className="relative z-10 w-72"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h3 className="mb-4 text-2xl font-semibold">
              Fully Customizable
            </h3>

            <p className="text-gray-500">
              Adjust settings, manage accounts and
              personalize your experience without
              limitations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}