import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Top navigation */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-xl font-extrabold tracking-tight text-gray-900">
            UniSphere
          </div>
          <div className="text-sm font-medium text-gray-500">
            — PCCOE Events Tracker
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-700">
          <Link to="/" className="hover:text-indigo-700">
            Home
          </Link>
          <Link to="/explore" className="hover:text-indigo-700">
            Explore
          </Link>
          <Link to="/about" className="hover:text-indigo-700">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/signin"
            className="hidden sm:inline-block px-4 py-2 rounded-lg border border-gray-300 bg-white shadow-sm text-sm hover:shadow-md"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:opacity-95 text-sm"
          >
            Sign Up
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <section className="lg:col-span-7">
            <h2 className="text-4xl md:text-5xl font-extrabold text-indigo-800 mb-4 leading-tight">
              <span className="underline decoration-indigo-300 decoration-4 underline-offset-4">
                Description and Info
              </span>
            </h2>

            <p className="text-lg text-gray-600 max-w-xl mb-8">
              Get the live updates about the ongoing events in the college. Feel
              free to explore and enjoy the app. Follow clubs, register, and
              keep track of activities happening across campus.
            </p>

            <div className="flex items-center gap-6">
              <Link
                to="/"
                className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-lg shadow-xl hover:opacity-95 transition"
              >
                Get Started
              </Link>

              <Link
                to="/explore"
                className="text-sm text-gray-600 hover:underline"
              >
                Learn more
              </Link>
            </div>
          </section>

          <aside className="lg:col-span-5 flex justify-center lg:justify-end relative">
            {/* soft decorative blob */}
            <div className="absolute -left-10 -top-8 w-64 h-64 rounded-full bg-gradient-to-br from-indigo-200 to-purple-200 opacity-60 blur-3xl"></div>

            <div className="w-full max-w-lg bg-white rounded-2xl p-4 shadow-2xl overflow-hidden relative z-10">
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                alt="students jumping illustration"
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
