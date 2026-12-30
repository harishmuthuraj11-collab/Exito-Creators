import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#080808] px-4 text-center text-white">
      <div className="max-w-md rounded-2xl border border-white/10 bg-[#171717] p-8 sm:p-10">
        <img
          src="/logo.jpg"
          alt="EXITO CREATORS"
          className="mx-auto h-16 w-16 rounded-xl object-contain bg-[#080808]"
        />
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#FFC107]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold">Page Not Found</h1>
        <p className="mt-3 text-sm text-[#C7C7C7]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-2.5 text-xs font-bold text-[#080808]"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
}
