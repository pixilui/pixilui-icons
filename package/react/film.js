/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-film{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-film *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-film .s{animation:pxi-film-s .85s}@keyframes pxi-film-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(3.75px);animation-timing-function:steps(1)}26.1%{transform:translateY(0)}32%{transform:translateY(0);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(3.75px);animation-timing-function:steps(1)}56.1%{transform:translateY(0)}62%{transform:translateY(0);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateY(3.75px)}100%{transform:translateY(3.75px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFilm = forwardRef(function IconFilm2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-film", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-film ${className}` : "pxi pxi-film",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16ZM7.5 3V21M16.5 3V21" }),
          /* @__PURE__ */ jsx("g", { className: "s", children: /* @__PURE__ */ jsx("path", { d: "M3 8.25H7.5M3 12H7.5M3 15.75H7.5M16.5 15.75H21M16.5 12H21M16.5 8.25H21" }) })
        ]
      }
    )
  ] });
});
export {
  IconFilm
};
