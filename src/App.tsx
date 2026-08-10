import { Routes, Route, useLocation } from "react-router-dom";
import { Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// Global Layout Components
import Header from "./Layout/Header";
import Footer from "./Layout/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import SmoothScroll from "./components/SmoothScrolling/SmoothScroll";
import routes from "./Routes/RoutesConfig";
import LoadingPage from "./pages/Loader";
import RouteFallback from "./components/RouteFallback/RouteFallback";
import "./App.css";
import MouseFollower from "./components/MouseFollower/MouseFollower";
import SlidingMenu from "./pages/SlidingMenu";
import ScrollProgressBar from "./components/ScrollProgressBar/ScrollProgressBar";

/**
 * AnimatedRoutes
 * --------------
 * Wraps the router switch in AnimatePresence so each page fades/slides in and
 * out on navigation — a subtle, premium "wipe" that ties the site together.
 */
const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            {routes.map((route, index) => (
              <Route key={index} path={route.path} element={route.element} />
            ))}
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
};

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <ScrollProgressBar />
    <SlidingMenu />
    <Header />
    <ScrollToTop />
    <SmoothScroll>
      {children}
      <Footer />
    </SmoothScroll>
  </>
);

function App() {
  // The cinematic loader plays ONCE on the initial site load. Since <App />
  // mounts a single time per page load, client-side route changes never
  // re-trigger it — they use the quiet <RouteFallback /> instead.
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 3200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{booting && <LoadingPage key="boot-loader" />}</AnimatePresence>

      <div className="app-container bg-black text-gray-300 text-4xl w-full min-h-screen h-full overflow-hidden relative">
        <MouseFollower />
        <MainLayout>
          <AnimatedRoutes />
        </MainLayout>
      </div>
    </>
  );
}

export default App;
