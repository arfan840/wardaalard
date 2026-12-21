import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found on Warda Al Ard Trading LLC."
        path="/404"
      />
      <section className="relative flex min-h-[70vh] items-center justify-center bg-[#F7F5EE] px-4 py-24">
        <div className="bg-subtle-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative max-w-xl text-center">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#61966A]">
            Error 404
          </p>
          <h1 className="mt-3 font-serif text-6xl font-semibold text-[#173F32] sm:text-7xl">
            Page Not Found
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#525B58]">
            The page you are looking for may have been moved or does not exist. Use the links
            below to return to Warda Al Ard Trading LLC.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#173F32] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F5EE] transition-colors hover:bg-[#102D24]"
            >
              <Home className="h-4 w-4 text-[#C5A56A]" />
              Back to Home
            </Link>
            <Link
              to="/storage-solutions"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#173F32]/25 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#173F32] transition-colors hover:bg-[#EBF2EC]"
            >
              <ArrowLeft className="h-4 w-4" />
              Storage Solutions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
