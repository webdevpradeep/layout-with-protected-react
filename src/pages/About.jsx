const AboutPage = () => {
  return (
    <div className="bg-gray-50">
      {/* HERO */}
      <section className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">
            About Inflection Institute
          </h1>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Empowering students with practical, job-ready skills through
            industry-focused education.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 items-center">
          {/* Text */}
          <div className="col-span-2">
            <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Inflection Institute is a professional training and skill
              development organization focused on empowering students,
              graduates, and working professionals with industry-ready skills.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe in hands-on learning, real-world projects, and
              mentorship-driven education that bridges the gap between academics
              and industry requirements.
            </p>
          </div>

          {/* Image */}
          <div>
            <img
              src="https://visit.inflection.org.in/assets/infrastructure/inf.JPG"
              alt="About Institute"
              className="w-full max-w-md mx-auto"
            />
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="p-8 shadow-md rounded-xl">
            <h3 className="text-2xl font-semibold mb-3 text-blue-600">
              Our Mission
            </h3>
            <p className="text-gray-600">
              To provide high-quality, affordable, and practical education that
              enables learners to build successful careers in technology and
              beyond.
            </p>
          </div>

          <div className="p-8 shadow-md rounded-xl">
            <h3 className="text-2xl font-semibold mb-3 text-blue-600">
              Our Vision
            </h3>
            <p className="text-gray-600">
              To become a leading skill-development institute recognized for
              excellence, innovation, and student success.
            </p>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Why Choose Us?</h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Industry Expert Trainers",
              "Hands-On Live Projects",
              "Placement Assistance",
              "Career-Focused Curriculum",
            ].map((item) => (
              <div
                key={item}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <h3 className="font-semibold mb-2">{item}</h3>
                <p className="text-sm text-gray-600">
                  Learn with practical exposure and career-oriented training.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4">
            Start Learning With Us Today
          </h2>
          <p className="text-gray-600 mb-6">
            Join Inflection Institute and take the first step towards a
            successful career.
          </p>
          <a
            href="/signup"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
