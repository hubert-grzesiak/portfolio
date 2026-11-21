import type { Metadata } from "next";
import "../styles/not-found.css";

// Replaces the root "index, follow" robots so the 404 carries only noindex.
export const metadata: Metadata = {
  robots: { index: false },
};

const NotFound = () => {
  return (
    <div className="relative h-full w-full">
      <div className="container-error-page">
        <div className="error-page">
          <div>
            <h1 data-h1="404">404</h1>
            <p data-p="NOT FOUND">NOT FOUND</p>
          </div>
        </div>
        {/* Plain <a> forces a full load: not-found.css sets overflow:hidden on
            html/body and Next never unloads route CSS on soft navigation. */}
        <a href="/" className="text-xl hover:text-gray-500">
          Back to home page
        </a>
      </div>
    </div>
  );
};

export default NotFound;
