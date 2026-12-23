import { GlassButton, GlassSurface } from "@glass-hq/liquid-glass/react";

// A panel of glass, or a solid panel with the same shape when glass is off.
export function Surface({ glass, radius = 28, className = "", children }) {
  if (glass) {
    return (
      <GlassSurface className={`surface ${className}`} radius={radius}>
        {children}
      </GlassSurface>
    );
  }
  return (
    <div className={`surface surface--solid ${className}`} style={{ borderRadius: radius }}>
      {children}
    </div>
  );
}

// A button of glass, or a plain button with the same look when glass is off.
export function ActionButton({ glass, className = "", children, ...rest }) {
  if (glass) {
    return (
      <GlassButton className={`action ${className}`} {...rest}>
        {children}
      </GlassButton>
    );
  }
  return (
    <button className={`action action--solid ${className}`} {...rest}>
      {children}
    </button>
  );
}
