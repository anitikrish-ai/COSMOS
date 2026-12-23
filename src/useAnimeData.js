import { useEffect, useState } from "react";
import { getSeasonNow, getTopAnime } from "./jikan";

// Loads both lists once per mount and again on retry.
// Each list has its own status, so one failing does not hide the other.
export function useAnimeData() {
  const [top, setTop] = useState({ status: "loading", items: [], error: "" });
  const [season, setSeason] = useState({ status: "loading", items: [], error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setTop({ status: "loading", items: [], error: "" });
    setSeason({ status: "loading", items: [], error: "" });

    (async () => {
      // One request at a time, to stay under the rate limit.
      try {
        const items = await getTopAnime(25);
        if (!cancelled) setTop({ status: "ready", items, error: "" });
      } catch (err) {
        if (!cancelled) setTop({ status: "error", items: [], error: err.message });
      }

      try {
        const items = await getSeasonNow(6);
        if (!cancelled) setSeason({ status: "ready", items, error: "" });
      } catch (err) {
        if (!cancelled) setSeason({ status: "error", items: [], error: err.message });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return { top, season, retry: () => setAttempt((a) => a + 1) };
}
