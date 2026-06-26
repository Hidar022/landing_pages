const reviews = [
  {
    name: "Albert Flores",
    text: "Very impressive video editing tool. It helped us create content much faster than before.",
  },
  {
    name: "Mr. Jan",
    text: "The templates are amazing and the workflow is extremely easy to understand.",
  },
  {
    name: "Daniel",
    text: "One of the best content creation tools we have used this year.",
  },
];

export default function VideoTestimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <h2 className="text-5xl font-bold">
            Few Words About Our
            <br />
            Video Editor
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">

          {reviews.map((review, index) => (
            <div
              key={index}
              className={`
                rounded-3xl
                p-8
                shadow-sm
                ${
                  index === 0
                    ? "bg-[#221B4E] text-white"
                    : "border bg-white"
                }
              `}
            >
              <div className="mb-6 text-4xl">
                "
              </div>

              <p className="mb-8 leading-7">
                {review.text}
              </p>

              <h4 className="font-semibold">
                {review.name}
              </h4>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}