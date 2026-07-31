import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { Link } from "react-router";


export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex justify-center">
          <div className="w-full max-w-2xl rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm">
            <h1 className="text-2xl font-semibold text-gray-900">Contact Me</h1>
            <p className="mt-4 text-gray-700">
              Feel free to reach out to me via email at: 
              <a href="mailto:laguitaojosephlester@gmail.com" className="text-blue-600 hover:underline">laguitaojosephlester@gmail.com</a>

            </p>
            <div className="mt-6 flex justify-center">
              <Link
                to="/contact"
                className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}