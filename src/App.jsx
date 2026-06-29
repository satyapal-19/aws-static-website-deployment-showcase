import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import BackToTop from "./components/shared/BackToTop";
import LoadingScreen from "./components/shared/LoadingScreen";
import ScrollProgress from "./components/shared/ScrollProgress";
import useTheme from "./hooks/useTheme";
import { navItems } from "./utils/siteData";

const HomePage = lazy(() => import("./pages/HomePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [theme, toggleTheme] = useTheme();
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowLoader(false), 1350);
    return () => window.clearTimeout(timer);
  }, []);

  const isHome = location.pathname === "/";

  const handleNavigate = (sectionId) => {
    if (!sectionId) {
      return;
    }

    if (!isHome) {
      navigate("/", { state: { scrollTo: sectionId } });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState({}, "", `#${sectionId}`);
    }
  };

  const navigation = useMemo(
    () =>
      navItems.map((item) => ({
        ...item,
        onClick: () => handleNavigate(item.id)
      })),
    [isHome]
  );

  return (
    <>
      <ScrollProgress />
      <LoadingScreen visible={showLoader} />
      <Navbar items={navigation} onNavigate={handleNavigate} theme={theme} onToggleTheme={toggleTheme} />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <BackToTop />
    </>
  );
}

export default function App() {
  return <AppShell />;
}
