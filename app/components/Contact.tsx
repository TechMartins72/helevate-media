import Form from "next/form";

const Contact = () => {
  return (
    <section className="mb-24">
      <main className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto px-6 py-4">
        <div>
          <p className="text-sm text-neutral-500 mb-8">Think bigger with us.</p>
          <h2 className="text-5xl font-semibold">
            Build a brand your future guests already believe in.
          </h2>
        </div>
        <div className="md:col-span-2 md:px-12">
          <Form action="" className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm text-neutral-500">
                  Name
                </label>
                <input
                  name="name"
                  id="name"
                  className="bg-transparent border-b border-neutral-400 focus:border-neutral-900 focus:outline-none py-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm text-neutral-500">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="bg-transparent border-b border-neutral-400 focus:border-neutral-900 focus:outline-none py-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="business" className="text-sm text-neutral-500">
                  Business name
                </label>
                <input
                  name="business"
                  id="business"
                  className="bg-transparent border-b border-neutral-400 focus:border-neutral-900 focus:outline-none py-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="businessType"
                  className="text-sm text-neutral-500"
                >
                  Type of business
                </label>
                <select
                  name="businessType"
                  id="businessType"
                  className="bg-transparent border-b border-neutral-400 focus:border-neutral-900 focus:outline-none py-2 focus:ring-blue-500"
                >
                  <option value="">Select one</option>
                  <option value="hotel">Hotel</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="cafe">Café</option>
                  <option value="bar">Bar</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="service" className="text-sm text-neutral-500">
                What are you looking for?
              </label>
              <select
                name="service"
                id="service"
                className="bg-transparent border-b border-neutral-400 focus:border-neutral-900 focus:outline-none py-2 focus:ring-blue-500"
              >
                <option value="">Select one</option>
                <option value="branding">Branding</option>
                <option value="print">Print</option>
                <option value="packaging">Packaging</option>
                <option value="website">Website</option>
                <option value="multiple">A mix of these</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="query" className="text-sm text-neutral-500">
                Tell us about the space you're building
              </label>
              <textarea
                name="query"
                id="query"
                rows={4}
                className="bg-transparent border-b border-neutral-400 focus:border-neutral-900 focus:outline-none py-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="flex flex-col group justify-start items-start mt-4">
              <button
                type="submit"
                className="font-medium text-lg w-fit cursor-pointer"
              >
                Submit
              </button>
              <span className="w-8 group-hover:w-16 transition-all duration-300 border border-neutral-600"></span>
            </div>
          </Form>
        </div>
      </main>
    </section>
  );
};

export default Contact;
