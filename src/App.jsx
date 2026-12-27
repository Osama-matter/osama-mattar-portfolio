import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { About, Contact, Experience, Footer, Hero, Navbar, Tech, Works } from "./components";
import { useIsDesktop } from "./hooks/useIsDesktop";
import { updatePageSeo } from "./utils/seo";

const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const StarsCanvas = lazy(() => import("./components/canvas/Stars"));

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
};

const HomePage = () => {
  const isDesktop = useIsDesktop();

  useEffect(() => {
    updatePageSeo();
  }, []);

  return (
    <div className='relative z-0 bg-primary'>
      <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
        <Navbar />
        <Hero />
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <div className='relative z-0'>
        <Contact />
        {isDesktop && (
          <Suspense fallback={null}>
            <StarsCanvas />
          </Suspense>
        )}
      </div>
      <Footer />
    </div>
  );
};

export const AppContent = ({ ProjectDetailComponent = ProjectDetail }) => (
  <>
    <ScrollManager />
    <Toaster
      position='bottom-right'
      toastOptions={{
        duration: 4500,
        style: {
          background: "#151515",
          color: "#F5F5F5",
          border: "1px solid #2A2A2A",
        },
        success: {
          iconTheme: {
            primary: "#FF6A13",
            secondary: "#0A0A0A",
          },
        },
        error: {
          iconTheme: {
            primary: "#EF4444",
            secondary: "#F5F5F5",
          },
        },
      }}
    />
    <Suspense
      fallback={
        <div className='min-h-screen bg-primary flex items-center justify-center text-secondary text-[15px]'>
          Loading...
        </div>
      }
    >
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/projects/:slug' element={<ProjectDetailComponent />} />
        <Route path='*' element={<ProjectDetailComponent />} />
      </Routes>
    </Suspense>
  </>
);

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
