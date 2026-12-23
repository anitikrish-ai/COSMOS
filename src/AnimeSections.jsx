import { useState } from "react";
import { ActionButton, Surface } from "./Surface";
import { displayTitle, posterOf, scoreText } from "./jikan";

// Keeps long synopses short at a word boundary.
function shorten(text, max = 220) {
  if (!text) return "No synopsis yet.";
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

function episodesText(anime) {
  if (!anime.episodes) return "Episodes TBA";
  return `${anime.episodes} ${anime.episodes === 1 ? "episode" : "episodes"}`;
}

function Poster({ anime }) {
  return (
    <a className="poster" href={anime.url} target="_blank" rel="noreferrer">
      <img className="poster-img" src={posterOf(anime)} alt="" loading="lazy" />
      <span className="poster-title">{displayTitle(anime)}</span>
      <span className="poster-meta">{scoreText(anime)}</span>
    </a>
  );
}

function PosterSkeleton() {
  return (
    <div className="poster poster--skeleton" aria-hidden="true">
      <span className="poster-img" />
      <span className="skel-line" />
    </div>
  );
}

// Shared wrapper: shows loading placeholders, an error with retry, or the content.
function LoadablePanel({ glass, status, error, onRetry, skeletons, children, label }) {
  return (
    <Surface glass={glass} radius={28} className="panel">
      <span className="sr-only" aria-live="polite">
        {status === "loading" ? `Loading ${label}` : ""}
      </span>

      {status === "loading" && skeletons}

      {status === "error" && (
        <div className="notice">
          <p>{error}</p>
          <ActionButton glass={glass} type="button" onClick={onRetry}>
            Try again
          </ActionButton>
        </div>
      )}

      {status === "ready" && children}
    </Surface>
  );
}

export function TopAnimePanel({ glass, state, onRetry }) {
  return (
    <LoadablePanel
      glass={glass}
      status={state.status}
      error={state.error}
      onRetry={onRetry}
      label="top anime"
      skeletons={
        <div className="row-scroll">
          {Array.from({ length: 6 }, (_, i) => (
            <PosterSkeleton key={i} />
          ))}
        </div>
      }
    >
      <div className="row-scroll">
        {state.items.slice(0, 12).map((anime) => (
          <Poster key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </LoadablePanel>
  );
}

export function SeasonPanel({ glass, state, onRetry }) {
  return (
    <LoadablePanel
      glass={glass}
      status={state.status}
      error={state.error}
      onRetry={onRetry}
      label="this season"
      skeletons={
        <div className="season-grid">
          {Array.from({ length: 6 }, (_, i) => (
            <PosterSkeleton key={i} />
          ))}
        </div>
      }
    >
      <div className="season-grid">
        {state.items.map((anime) => (
          <Poster key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </LoadablePanel>
  );
}

// Picks a different title from the loaded list each time you press Shuffle.
function pickIndex(length, avoid) {
  if (length <= 1) return 0;
  let i;
  do {
    i = Math.floor(Math.random() * length);
  } while (i === avoid);
  return i;
}

export function ShufflePanel({ glass, state, onRetry }) {
  const [index, setIndex] = useState(() => pickIndex(state.items.length, -1));

  return (
    <LoadablePanel
      glass={glass}
      status={state.status}
      error={state.error}
      onRetry={onRetry}
      label="a pick for you"
      skeletons={<div className="feature feature--skeleton" aria-hidden="true" />}
    >
      {state.items.length > 0 && (() => {
        const anime = state.items[index % state.items.length];
        const genres = (anime.genres || []).map((g) => g.name).slice(0, 3).join(" · ");
        return (
          <div className="feature">
            <img className="feature-img" src={posterOf(anime)} alt="" loading="lazy" />
            <div className="feature-body">
              <p className="eyebrow">
                {anime.type || "Anime"}
                {anime.year ? ` · ${anime.year}` : ""}
              </p>
              <h3>{displayTitle(anime)}</h3>
              <p className="feature-meta">
                {scoreText(anime)} · {episodesText(anime)}
                {genres ? ` · ${genres}` : ""}
              </p>
              <p className="feature-synopsis">{shorten(anime.synopsis)}</p>
              <div className="feature-actions">
                <ActionButton
                  glass={glass}
                  type="button"
                  onClick={() => setIndex((i) => pickIndex(state.items.length, i))}
                >
                  Shuffle
                </ActionButton>
                <a className="feature-link" href={anime.url} target="_blank" rel="noreferrer">
                  View on MyAnimeList
                </a>
              </div>
            </div>
          </div>
        );
      })()}
    </LoadablePanel>
  );
}
