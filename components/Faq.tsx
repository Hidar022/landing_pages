const faqs = [
  {
    title: "The Best Financial Accounting App Ever!",
    color: true,
  },
  {
    title: "The Best Financial Accounting App Ever!",
    color: false,
  },
  {
    title: "The Best Financial Accounting App Ever!",
    color: false,
  },
  {
    title: "The Best Financial Accounting App Ever!",
    color: true,
  },
  {
    title: "The Best Financial Accounting App Ever!",
    color: true,
  },
  {
    title: "The Best Financial Accounting App Ever!",
    color: false,
  },
];

export default function Faq() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        
        <p className="mb-2 text-sm font-semibold uppercase text-blue-500">
          FAQ
        </p>

        <h2 className="mb-12 text-5xl font-bold">
          Frequently Asked
          <br />
          Questions
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-3xl p-8 ${
                faq.color
                  ? "bg-blue-400 text-white"
                  : "bg-gray-100"
              }`}
            >
              <h3 className="mb-4 text-2xl font-bold">
                {faq.title}
              </h3>

              <p>
                Arcu at dictum sapien mollis. Vulputate sit
                id accumsan ultricies. In ultrices malesuada.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}