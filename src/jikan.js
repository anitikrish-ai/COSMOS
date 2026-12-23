// Jikan is a free, unofficial API for MyAnimeList data. No key needed.
// It is rate limited (about 3 requests per second, 60 per minute), so the home page
// makes only a couple of requests and never polls.
const BASE = "https://api.jikan.moe/v4";
const TIMEOUT_MS = 10000;

async function jikanGet(path, params = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${BASE}${path}?${query}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    if (res.status === 429) {
      throw new Error("Too many requests. Wait a moment and try again.");
    }
    if (!res.ok) {
      throw new Error(`Anime data isn't available right now (error ${res.status}).`);
    }

    const json = await res.json();
    return json.data;
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error("The anime service took too long to respond. Try again.");
    }
    if (err instanceof TypeError) {
      throw new Error("Couldn't reach the anime service. Check your connection.");
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// sfw=true filters out adult titles.
export function getTopAnime(limit = 25) {
  return jikanGet("/top/anime", { limit, sfw: "true" });
}

export function getSeasonNow(limit = 6) {
  return jikanGet("/seasons/now", { limit, sfw: "true" });
}

// English title when MyAnimeList has one, otherwise the default title.
export function displayTitle(anime) {
  return anime.title_english || anime.title;
}

export function posterOf(anime) {
  return anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url || "";
}

export function scoreText(anime) {
  return anime.score ? `★ ${anime.score.toFixed(1)}` : "No score yet";
}
