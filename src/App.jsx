import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { About, Contact, Experience, Footer, Hero, Navbar, Tech, Works, StarsCanvas } from "./components";

const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));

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

const DEFAULT_TITLE = "Osama Mattar | Backend Developer";
const DEFAULT_DESCRIPTION =
  "Osama Mattar — Backend Developer building secure systems with ASP.NET Core, SQL Server, and PostgreSQL.";

const setMetaTag = (name, content) => {
  const el = document.querySelector(`meta[name="${name}"]`);
  if (el) el.setAttribute("content", content);
};

const HomePage = () => {
  useEffect(() => {
    document.title = DEFAULT_TITLE;
    setMetaTag("description", DEFAULT_DESCRIPTION);
    setMetaTag("robots", "index, follow");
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
        <StarsCanvas />
      </div>
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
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
          <Route path='/projects/:slug' element={<ProjectDetail />} />
          <Route path='*' element={<ProjectDetail />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
