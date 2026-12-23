import { useState } from "react";
import { GlassSurface } from "@glass-hq/liquid-glass/react";
import LoginForm from "./LoginForm";

// Glass needs WebGL2 and OffscreenCanvas. People who ask their system for less
// transparency get a solid card instead, so the content stays readable either way.
function canUseGlass() {
  if (typeof OffscreenCanvas === "undefined") return false;
  if (!document.createElement("canvas").getContext("webgl2")) return false;
  if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches) return false;
  return true;
}

export default function LoginPage() {
  const [glass] = useState(canUseGlass);

  if (!glass) {
    return (
      <div className="card card--solid">
        <LoginForm glass={false} />
      </div>
    );
  }

  return (
    <GlassSurface className="card" radius={36}>
      <LoginForm glass />
    </GlassSurface>
  );
}
