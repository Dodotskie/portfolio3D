import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { Link } from "react-router";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex justify-center">
          <div className="w-full max-w-2xl rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
            <h1 className="text-2xl font-semibold text-gray-900">Hi, I'm Joseph Lester Laguitao!</h1>
            <p className="mt-4 text-gray-700">
              I'm a 3rd-year Bachelor of Science in Information Technology (BSIT) student at Cordova Public College.
            </p>

            <div className="mt-6 flex justify-center">
              <Link
                to="/about"
                className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Get to know me
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}