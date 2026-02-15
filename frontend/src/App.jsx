import { useEffect, useMemo, useState } from "react";
import "./App.css";
import {
  AdminPanel,
  AmenitiesSection,
  ConnectivitySection,
  DeveloperSection,
  ExploreSection,
  FaqSection,
  FloorPlansSection,
  FooterSection,
  HeroSection,
  OverviewSection,
  Topbar,
  UpdatesSection,
} from "./components";
import { fallbackContent, imageSet } from "./data/content";
import useHashRoute from "./hooks/useHashRoute";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5175";

function App() {
  const [content, setContent] = useState(fallbackContent);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState(
    () => localStorage.getItem("adminToken") || "",
  );
  const hash = useHashRoute();
  const isAdminView = hash === "#/admin";

  const auth = useMemo(
    () => ({
      isAuthed: Boolean(token),
    }),
    [token],
  );

  useEffect(() => {
    let isMounted = true;
    const loadContent = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/content`);
        if (!response.ok) throw new Error("Failed to load content");
        const data = await response.json();
        if (isMounted && data) setContent(data);
      } catch (error) {
        setStatus("Using local fallback content.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    loadContent();
    return () => {
      isMounted = false;
    };
  }, []);

  const updateContent = (path, value) => {
    setContent((prev) => {
      const copy = JSON.parse(JSON.stringify(prev));
      let ref = copy;
      for (let i = 0; i < path.length - 1; i += 1) {
        ref = ref[path[i]];
      }
      ref[path[path.length - 1]] = value;
      return copy;
    });
  };

  const handleLogin = async (credentials) => {
    setStatus("Signing in...");
    try {
      const response = await fetch(`${API_BASE}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      if (!response.ok) throw new Error("Invalid credentials");
      const data = await response.json();
      localStorage.setItem("adminToken", data.token);
      setToken(data.token);
      setStatus("Signed in successfully.");
    } catch (error) {
      setStatus("Login failed. Check credentials and try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setToken("");
    setStatus("Logged out.");
  };

  const handleSave = async () => {
    if (!token) return;
    setStatus("Saving content...");
    try {
      const response = await fetch(`${API_BASE}/api/content`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token,
        },
        body: JSON.stringify(content),
      });
      if (!response.ok) throw new Error("Failed to save content");
      setStatus("Changes saved.");
      window.alert("Changes saved successfully.");
    } catch (error) {
      setStatus("Save failed. Check API connection.");
    }
  };

  if (isAdminView) {
    return (
      <AdminPanel
        content={content}
        onChange={updateContent}
        onSave={handleSave}
        auth={auth}
        onLogin={handleLogin}
        onLogout={handleLogout}
        status={status}
      />
    );
  }

  return (
    <div className="page">
      <Topbar
        brand={content.nav.brand}
        menu={content.nav.menu}
        cta={content.nav.cta}
      />
      <HeroSection content={content.hero} image={imageSet.hero} />
      <OverviewSection content={content.overview} image={imageSet.overview} />
      <ConnectivitySection content={content.connectivity} />
      <AmenitiesSection
        content={content.amenities}
        image={imageSet.amenities}
      />
      <ExploreSection content={content.explore} images={imageSet.explore} />
      <FloorPlansSection
        content={content.floorPlans}
        image={imageSet.floorPlan}
        video={imageSet.video}
      />
      <DeveloperSection content={content.developer} />
      <UpdatesSection content={content.updates} images={imageSet.updates} />
      <FaqSection content={content.faqs} />
      <FooterSection content={content.footer} />

      {isLoading && <div className="loading">Loading content...</div>}
    </div>
  );
}

export default App;
