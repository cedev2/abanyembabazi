import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const PageNotFound = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
            <h1 className="text-9xl font-bold text-slate-200">404</h1>
            <h2 className="text-3xl font-semibold text-slate-800 mt-4">Page Not Found</h2>
            <p className="text-slate-600 mt-2 max-w-md">
                Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
            </p>
            <Link
                to="/"
                className="mt-8 flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition-colors"
            >
                <Home size={20} />
                Back to Home
            </Link>
        </div>
    );
};

export default PageNotFound;
