const Reviews = () => {
  return (
    <section className="mb-24 bg-neutral-100 py-24">
      <main className="flex flex-col gap-10 max-w-7xl mx-auto px-6 py-4">
        <div>
          <p className="text-sm text-neutral-500 mb-4">What our clients say.</p>
          <h2 className="text-6xl font-semibold">Testimonials</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white px-10 py-15 rounded-lg">
            <div className="mb-4">
              <p className="font-semibold">Aisha T.</p>
              <span className="text-sm text-neutral-500">CEO, Luxe Hotels</span>
            </div>
            <p className="text-lg mb-4">
              "Helevate Media didn't just redesign our brand — they understood
              our guests before we did. Every touchpoint now feels intentional,
              from the menu to the website. Bookings from our new site have
              noticeably increased since launch."
            </p>
          </div>
          <div className="bg-white px-10 py-15 rounded-lg">
            <div className="mb-4">
              <p className="font-semibold">Daniel O.</p>
              <span className="text-sm text-neutral-500">
                CEO, Kani Restaurants
              </span>
            </div>
            <p className="text-lg mb-4">
              "Working with Helevate felt different from other studios. They
              asked hard questions about who we actually are, not just what we
              wanted to look like. The final brand identity finally matches the
              food we serve."
            </p>
          </div>
          <div className="bg-white px-10 py-15 rounded-lg">
            <div className="mb-4">
              <p className="font-semibold">Grace M.</p>
              <span className="text-sm text-neutral-500">
                Founder, We Gold Hotel
              </span>
            </div>
            <p className="text-lg mb-4">
              "Our packaging used to blend in. Helevate gave it a voice —
              customers now recognize our bags across the street. Small studio,
              but the attention to detail rivals agencies ten times their size."
            </p>
          </div>{" "}
          <div className="bg-white px-10 py-15 rounded-lg">
            <div className="mb-4">
              <p className="font-semibold">Kunle A.</p>
              <span className="text-sm text-neutral-500">
                Hotel Group Marketing Lead
              </span>
            </div>
            <p className="text-lg mb-4">
              "What stood out was how closely they listened before designing
              anything. Helevate's process felt strategic, not decorative. Our
              new website reflects the experience guests actually get when they
              walk through our doors."
            </p>
          </div>
          <div className="col-span-2 flex justify-center items-center px-10">
            <h2 className="text-5xl">
              Your brand deserves this same care.{" "}
              <span className="text-neutral-500">
                Let's build something worth talking about -{" "}
              </span>
              together.
            </h2>
          </div>
        </div>
      </main>
    </section>
  );
};

export default Reviews;
