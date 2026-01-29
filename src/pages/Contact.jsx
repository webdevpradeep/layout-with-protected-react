import { Phone, Mail, MapPin } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="bg-gray-50">
      {/* HERO */}
      <section className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Have questions? We’re here to help you start your learning journey.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>

            <p className="text-gray-600">
              Reach out to Inflection Institute for admissions, course details,
              or any general queries. Our team will respond as soon as possible.
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="text-blue-600" />
                <span>+91 73950 81624</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-blue-600" />
                <span>team@inflection.org.in</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-blue-600" />
                <span>Inflection Institute, India</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white shadow-md rounded-xl p-8">
            <h3 className="text-xl font-semibold mb-6">Send Us a Message</h3>

            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <iframe
            title="Institute Location"
            className="w-full h-80 rounded-xl border"
            src="https://www.google.com/maps?q=India&output=embed"
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
