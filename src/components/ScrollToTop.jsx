import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Esto fuerza a que, al cambiar de ruta, el scroll sea al inicio (0, 0)
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}