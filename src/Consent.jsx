import { useEffect, useState } from "react";
import { safeTags, track } from "./metrics";
export default function Consent() {
  const [yes, set] = useState(false);
  useEffect(() => {
    set(sessionStorage.getItem("measurement") === "yes");
    function click(e) {
      const a = e.target.closest("a");
      if (!a) return;
      track(
        a.dataset.event ||
          (a.hostname === "wa.me"
            ? "whatsapp"
            : a.protocol === "mailto:"
              ? "email"
              : a.protocol === "tel:"
                ? "phone"
                : null),
      );
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return (
    <button
      onClick={() => {
        if (yes) {
          sessionStorage.removeItem("measurement");
          sessionStorage.removeItem("tags");
        } else {
          sessionStorage.setItem("measurement", "yes");
          sessionStorage.setItem(
            "tags",
            JSON.stringify(safeTags(location.search)),
          );
        }
        set(!yes);
      }}
    >
      {yes
        ? "Wycofaj zgodę na pomiar"
        : "Zezwól na liczenie interakcji i źródeł kampanii w tej karcie"}
    </button>
  );
}
