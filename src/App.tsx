import { useEffect, useState } from "react";
import { FloatingBookButton } from "./components/FloatingBookButton";
import { Booking } from "./sections/Booking";
import { Gallery } from "./sections/Gallery";
import { Hero } from "./sections/Hero";
import { Navbar } from "./sections/Navbar";
import { Footer } from "./sections/Footer";
import { Location } from "./sections/Location";
import { Reviews } from "./sections/Reviews";
import { Services } from "./sections/Services";

type ThemeMode = "dark" | "light";

function getInitialTheme(): ThemeMode {
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;

  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  function handleToggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <>
      <Navbar theme={theme} onThemeToggle={handleToggleTheme} />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Reviews />
        <Booking />
        <Location />
      </main>
      <FloatingBookButton />
      <Footer />
    </>
  );
}

export default App;