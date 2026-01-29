import { Link } from "react-router";

const ForgotPasswordPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-blue-600">Forgot Password</h2>
          <p className="text-gray-500 mt-2">
            Enter your registered email or mobile number
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5">
          {/* Email / Mobile */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Email / Mobile
            </label>
            <input
              type="text"
              placeholder="Enter email or mobile"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Send Reset Link / OTP
          </button>
        </form>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-6 space-y-2">
          <p>
            Remember your password?
            <Link
              to="/auth/login"
              className="text-blue-600 ml-1 hover:underline"
            >
              Login
            </Link>
          </p>
          <p>
            Don’t have an account?
            <Link
              to="/auth/signup"
              className="text-blue-600 ml-1 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
