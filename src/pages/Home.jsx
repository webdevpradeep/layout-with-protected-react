import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const HomePage = () => {
  const { isLogin, name } = useContext(AuthContext);

  // const globalContext = useContext(AuthContext);
  // const name = globalContext.name;
  // const isLogin = globalContext.isLogin;

  console.log(name);
  console.log(isLogin);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Learn Job-Ready Skills <br />
              <span className="text-yellow-300">With Placement Support</span>
            </h1>
            <p className="mt-6 text-lg text-blue-100">
              Inflection Institute empowers students with industry-ready
              training in Web, App & Emerging Technologies.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="/auth/signup"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
              >
                Get Started
              </a>
              <a
                href="/courses"
                className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600"
              >
                View Courses
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
              alt="Learning"
            />
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Popular Courses
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              "Web Development",
              "App Development",
              "Data Science",
              "AI & Machine Learning",
              "Cyber Security",
              "Digital Marketing",
            ].map((course) => (
              <div
                key={course}
                className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-2">{course}</h3>
                <p className="text-sm text-gray-600">
                  Industry-oriented training with real projects and mentorship.
                </p>
                <button className="mt-4 text-blue-600 font-medium hover:underline">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">
            Why Choose Inflection Institute?
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              "Expert Trainers",
              "Live Projects",
              "Placement Support",
              "Affordable Fees",
            ].map((item) => (
              <div key={item} className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item}</h3>
                <p className="text-sm text-gray-600">
                  Learn with practical exposure and industry standards.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-blue-600 text-white py-14">
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-3xl font-bold">5K+</h3>
            <p className="text-blue-100">Students Trained</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">50+</h3>
            <p className="text-blue-100">Expert Trainers</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">100+</h3>
            <p className="text-blue-100">Hiring Partners</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">85%</h3>
            <p className="text-blue-100">Placement Rate</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Career?
          </h2>
          <p className="text-gray-600 mb-6">
            Join Inflection Institute and become industry-ready today.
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

export default HomePage;
