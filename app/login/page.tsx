import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your BoxNCase WMS account.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md text-center">
        <img
          src="/logo.png"
          alt="BoxNCase WMS"
          className="h-10 mx-auto mb-8"
        />

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Log In</h1>
        <p className="text-gray-500 mb-8">
          Welcome back. Sign in to your account.
        </p>

        <form className="space-y-4 text-left">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="you@company.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#004aad]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#004aad]"
            />
          </div>
          <div className="text-right">
            <Link
              href="#"
              className="text-sm text-[#004aad] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <button
            type="button"
            className="w-full bg-[#004aad] text-white font-medium py-2.5 rounded-lg hover:bg-[#003a8c] transition"
          >
            Log In
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-6">
          Don&#39;t have an account?{" "}
          <Link href="/signup" className="text-[#004aad] font-medium hover:underline">
            Sign up free
          </Link>
        </p>

        <div className="mt-10 pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Powered by <span className="font-semibold text-gray-500">BoxNCase</span>
          </p>
        </div>

        <div className="mt-6">
          <Link
            href="/"
            className="text-[#004aad] font-medium hover:underline text-sm"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
