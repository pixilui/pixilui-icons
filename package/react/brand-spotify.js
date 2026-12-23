/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-spotify{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-spotify *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-spotify .w{animation:pxi-brand-spotify-w 1.1s}@keyframes pxi-brand-spotify-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1.03)}92%{transform:none}}}.pxi-brand-spotify .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-spotify path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-spotify path{fill:#1ED760}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandSpotify = forwardRef(function IconBrandSpotify2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-spotify", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
      "svg",
      {
        ref,
        viewBox: "0 0 24 24",
        width: size,
        height: size,
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": named ? void 0 : true,
        role: named ? "img" : void 0,
        ...props,
        "data-pxi-still": still ? "" : void 0,
        className: className ? `pxi pxi-brand-spotify ${className}` : "pxi pxi-brand-spotify",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22S22 17.5 22 12S17.55 2 12 2M16.6 16.45C16.4 16.75 16.05 16.85 15.75 16.65C13.4 15.2 10.45 14.9 6.95 15.7C6.6 15.8 6.3 15.55 6.2 15.25C6.1 14.9 6.35 14.6 6.65 14.5C10.45 13.65 13.75 14 16.35 15.6C16.7 15.75 16.75 16.15 16.6 16.45M17.8 13.7C17.55 14.05 17.1 14.2 16.75 13.95C14.05 12.3 9.95 11.8 6.8 12.8C6.4 12.9 5.95 12.7 5.85 12.3S5.95 11.45 6.35 11.35C10 10.25 14.5 10.8 17.6 12.7C17.9 12.85 18.05 13.35 17.8 13.7M17.9 10.9C14.7 9 9.35 8.8 6.3 9.75C5.8 9.9 5.3 9.6 5.15 9.15C5 8.65 5.3 8.15 5.75 8C9.3 6.95 15.15 7.15 18.85 9.35C19.3 9.6 19.45 10.2 19.2 10.65C18.95 11 18.35 11.15 17.9 10.9" })
      }
    )
  ] });
});
export {
  IconBrandSpotify
};
