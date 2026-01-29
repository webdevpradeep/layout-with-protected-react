const TermsAndConditionsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-8">
        {/* Title */}
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          Terms & Conditions
        </h1>
        <p className="text-sm text-gray-500 mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        {/* Content */}
        <div className="space-y-6 text-gray-700 leading-relaxed text-sm">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              1. Introduction
            </h2>
            <p>
              Welcome to <strong>Inflection Institute</strong>. By accessing or
              using our website, mobile app, courses, or services, you agree to
              be bound by these Terms & Conditions. If you do not agree, please
              do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              2. Eligibility
            </h2>
            <p>
              You must be at least 16 years of age to register. By enrolling,
              you confirm that the information provided by you is accurate and
              complete.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              3. Account Responsibility
            </h2>
            <p>
              You are responsible for maintaining the confidentiality of your
              login credentials. Any activity performed through your account
              will be considered your responsibility.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              4. Course Enrollment & Fees
            </h2>
            <p>
              Course fees once paid are non-refundable unless explicitly stated.
              Inflection Institute reserves the right to modify course content,
              schedule, or instructors without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              5. Intellectual Property
            </h2>
            <p>
              All course materials, videos, notes, logos, and content are the
              intellectual property of Inflection Institute. Reproduction,
              sharing, or resale without permission is strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              6. Code of Conduct
            </h2>
            <p>
              Users must behave respectfully with instructors, staff, and fellow
              students. Any misuse, harassment, or unethical activity may result
              in account suspension or termination.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              7. Placement Assistance
            </h2>
            <p>
              Placement support is provided as guidance and opportunity
              assistance only. Inflection Institute does not guarantee job
              placement or salary.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              8. Limitation of Liability
            </h2>
            <p>
              We shall not be liable for any direct or indirect damages arising
              from the use or inability to use our services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              9. Termination
            </h2>
            <p>
              We reserve the right to suspend or terminate accounts that violate
              these terms without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              10. Changes to Terms
            </h2>
            <p>
              Inflection Institute may update these Terms & Conditions at any
              time. Continued use of our services implies acceptance of the
              revised terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              11. Contact Us
            </h2>
            <p>
              If you have any questions regarding these Terms, please contact us
              at:
              <br />
              <span className="font-medium">Email: team@inflection.org.in</span>
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Inflection Institute. All rights
          reserved.
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;
