import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-4">
      <div>
        <div className="text-8xl font-black bg-gradient-to-r from-[#8000FF] to-[#D000FF] bg-clip-text text-transparent mb-4">404</div>
        <h1 className="text-3xl font-bold text-white mb-3">Page Not Found</h1>
        <p className="text-[#A1A1AA] mb-8">The page you're looking for doesn't exist.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8000FF] to-[#D000FF] text-white font-semibold">
          <Home size={16} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
