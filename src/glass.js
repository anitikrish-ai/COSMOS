// Glass needs WebGL2 and OffscreenCanvas. People who ask their system for less
// transparency get solid surfaces instead, so content stays readable either way.
export function canUseGlass() {
  if (typeof OffscreenCanvas === "undefined") return false;
  if (!document.createElement("canvas").getContext("webgl2")) return false;
  if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches) return false;
  return true;
}
