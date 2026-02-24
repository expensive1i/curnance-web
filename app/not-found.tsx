import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      {/* Layered 404 */}
      <div className="relative mb-6">
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] sm:text-[160px] font-extrabold text-blue-100 select-none pointer-events-none z-0">404</span>
        <span className="relative text-[72px] sm:text-[120px] font-extrabold text-blue-600 drop-shadow-lg z-10">404</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4 text-center">Page Not Found</h2>
      <p className="text-lg sm:text-2xl text-blue-800 mb-10 text-center max-w-lg">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg hover:bg-blue-700 transition-all text-lg sm:text-xl">
        Go to Homepage
      </Link>
    </div>
  );
} 