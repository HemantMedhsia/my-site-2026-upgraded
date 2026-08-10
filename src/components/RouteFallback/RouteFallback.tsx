import React from "react";

/**
 * RouteFallback
 * -------------
 * Lightweight Suspense fallback used while lazy route chunks stream in on
 * client-side navigation. The full cinematic loader is reserved for the very
 * first site load only — subsequent navigations get this quiet spinner.
 */
const RouteFallback: React.FC = () => (
  <div className="flex min-h-[70vh] w-full items-center justify-center">
    <span className="h-9 w-9 animate-spin rounded-full border-2 border-white/15 border-t-teal-300" />
  </div>
);

export default RouteFallback;
