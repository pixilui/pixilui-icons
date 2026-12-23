/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ruler{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ruler *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ruler .r{animation:pxi-ruler-r .9s}@keyframes pxi-ruler-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(-1.4px,1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(1.4px,-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translate(-.2px,.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ruler .m{animation:pxi-ruler-m .56s calc(var(--i)*75ms)}@keyframes pxi-ruler-m{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{stroke-dashoffset:-1;opacity:1}22.1%,32%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}33%{opacity:1}82%{stroke-dashoffset:0;opacity:1}}}.pxi-ruler [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRuler = forwardRef(function IconRuler2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ruler", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ruler ${className}` : "pxi pxi-ruler",
        children: /* @__PURE__ */ jsxs("g", { className: "r", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.44 17.94A2.4 2.4 0 0 1 3.44 14.55L14.55 3.44A2.4 2.4 0 0 1 17.94 3.44L20.56 6.06A2.4 2.4 0 0 1 20.56 9.45L9.45 20.56A2.4 2.4 0 0 1 6.06 20.56Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", pathLength: "1", style: { "--i": "0" }, d: "M4.75 13.24L6.87 15.36" }),
          /* @__PURE__ */ jsx("path", { className: "m", pathLength: "1", style: { "--i": "1" }, d: "M6.87 11.12L9.88 14.12" }),
          /* @__PURE__ */ jsx("path", { className: "m", pathLength: "1", style: { "--i": "2" }, d: "M8.99 8.99L11.12 11.12" }),
          /* @__PURE__ */ jsx("path", { className: "m", pathLength: "1", style: { "--i": "3" }, d: "M11.12 6.87L14.12 9.88" }),
          /* @__PURE__ */ jsx("path", { className: "m", pathLength: "1", style: { "--i": "4" }, d: "M13.24 4.75L15.36 6.87" })
        ] })
      }
    )
  ] });
});
export {
  IconRuler
};
