/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-film-reel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-film-reel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-film-reel .r{animation:pxi-film-reel-r 1.1s}@keyframes pxi-film-reel-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(200deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(177deg)}94%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-film-reel .t{animation:pxi-film-reel-t 1.1s}@keyframes pxi-film-reel-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(1.04,1)}94%{transform:none}}}.pxi-film-reel .r{transform-box:view-box;transform-origin:11.25px 11.25px}.pxi-film-reel .t{transform-box:view-box;transform-origin:11.25px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFilmReel = forwardRef(function IconFilmReel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-film-reel", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsxs(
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
        className: className ? `pxi pxi-film-reel ${className}` : "pxi pxi-film-reel",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 11.25a8.75 8.75 0 1 1 17.5 0a8.75 8.75 0 1 1 -17.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.55 6.6a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M14.2 11.25a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.55 15.9a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M4.9 11.25a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.95 11.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.25 11.25L11.26 11.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M11.25 20H21.75" })
        ]
      }
    )
  ] });
});
export {
  IconFilmReel
};
