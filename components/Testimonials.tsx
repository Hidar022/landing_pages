export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider">
            Testimonial
          </p>

          <h2 className="mt-2 text-5xl font-bold">
            What Our Users
            <br />
            Say About Us?
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">

          {/* User Circle */}
          <div className="relative flex justify-center">

            <div className="absolute h-[350px] w-[350px] rounded-full border border-gray-300" />

            <div className="absolute h-[450px] w-[450px] rounded-full border border-gray-300" />

            <img
              src="/images/testimonial-main.png"
              alt="user"
              className="relative z-10 h-56 w-56 rounded-full object-cover"
            />

            {/* Small avatars */}
            <img
              src="/images/avatar.png"
              alt=""
              className="absolute left-12 top-12 h-14 w-14 rounded-full"
            />

            <img
              src="/images/avatar.png"
              alt=""
              className="absolute right-10 top-24 h-14 w-14 rounded-full"
            />

            <img
              src="/images/avatar.png"
              alt=""
              className="absolute bottom-10 left-20 h-14 w-14 rounded-full"
            />

            <img
              src="/images/avatar.png"
              alt=""
              className="absolute bottom-12 right-20 h-14 w-14 rounded-full"
            />
          </div>

          {/* Text */}
          <div>
            <h3 className="mb-6 text-3xl font-bold">
              The Best Financial Accounting App Ever!
            </h3>

            <p className="mb-6 text-gray-500">
              Arcu at dictum sapien mollis. Vulputate sit
              id accumsan ultricies. In ultrices malesuada
              elit mauris.
            </p>

            <div className="mb-6 flex gap-2">
              <img
                src="/images/partner.png"
                alt=""
                className="h-10 w-10 rounded-full"
              />

              <img
                src="/images/partner.png"
                alt=""
                className="h-10 w-10 rounded-full"
              />

              <img
                src="/images/partner.png"
                alt=""
                className="h-10 w-10 rounded-full"
              />

              <img
                src="/images/partner.png"
                alt=""
                className="h-10 w-10 rounded-full"
              />
            </div>

            <p className="font-semibold">
              Nick Jonas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}