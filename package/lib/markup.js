const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";

/** An icon's style and shapes as the inside of its <svg>, the way the plain SVG file carries them. */
export const inside = (css, shapes, still) => "<style>" + css + (still ? stillCss : "") + "</style>" + shapes;
