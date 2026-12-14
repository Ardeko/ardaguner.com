import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pages, baseUrl, gameSchema } from "../data/metadata";

export default function Metadata({ language }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const page = pages[path];
    document.querySelector('meta[name="robots"]').content = page ? "index, follow" : "noindex, follow";
    const schema = document.getElementById("game-schema");
    if (path !== "/case/koncolos") schema?.remove();
    else if (!schema) {
      const script = document.createElement("script");
      script.id = "game-schema";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(gameSchema);
      document.head.appendChild(script);
    }
    if (!page) return;
    const [title, description] = page[language];
    const image = baseUrl + (page.image || "/og.jpg");
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = baseUrl + path;
    document.querySelector('meta[name="description"]').content = description;
    for (const [key, value] of Object.entries({title, description, image, "image:alt": title})) {
      document.querySelector(`meta[property="og:${key}"]`).content = value;
      document.querySelector(`meta[name="twitter:${key}"]`).content = value;
    }
    document.querySelector('meta[property="og:url"]').content = baseUrl + path;
    document.querySelector('meta[property="og:locale"]').content = language === "tr" ? "tr_TR" : "en_US";
    document.querySelector('meta[property="og:locale:alternate"]').content = language === "tr" ? "en_US" : "tr_TR";
  }, [pathname, language]);
  return null;
}
