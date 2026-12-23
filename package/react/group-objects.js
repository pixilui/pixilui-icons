/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-group-objects{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-group-objects *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-group-objects .f{animation:pxi-group-objects-f .9s}@keyframes pxi-group-objects-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.16);opacity:0}26%{transform:scale(1.18);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{opacity:1}48%{transform:scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.05)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-group-objects .o{animation:pxi-group-objects-o .9s}@keyframes pxi-group-objects-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.1)}38%{transform:scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:scale(.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.08)}86%{transform:none}}}.pxi-group-objects .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGroupObjects = forwardRef(function IconGroupObjects2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-group-objects", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-group-objects ${className}` : "pxi pxi-group-objects",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M2 3.1A1.1 1.1 0 0 1 3.1 2L4.4 2A1.1 1.1 0 0 1 5.5 3.1L5.5 4.4A1.1 1.1 0 0 1 4.4 5.5L3.1 5.5A1.1 1.1 0 0 1 2 4.4Z" }),
            /* @__PURE__ */ jsx("path", { d: "M18.5 3.1A1.1 1.1 0 0 1 19.6 2L20.9 2A1.1 1.1 0 0 1 22 3.1L22 4.4A1.1 1.1 0 0 1 20.9 5.5L19.6 5.5A1.1 1.1 0 0 1 18.5 4.4Z" }),
            /* @__PURE__ */ jsx("path", { d: "M18.5 19.6A1.1 1.1 0 0 1 19.6 18.5L20.9 18.5A1.1 1.1 0 0 1 22 19.6L22 20.9A1.1 1.1 0 0 1 20.9 22L19.6 22A1.1 1.1 0 0 1 18.5 20.9Z" }),
            /* @__PURE__ */ jsx("path", { d: "M2 19.6A1.1 1.1 0 0 1 3.1 18.5L4.4 18.5A1.1 1.1 0 0 1 5.5 19.6L5.5 20.9A1.1 1.1 0 0 1 4.4 22L3.1 22A1.1 1.1 0 0 1 2 20.9Z" }),
            /* @__PURE__ */ jsx("path", { d: "M5.5 3.75H18.5M20.25 5.5V18.5M18.5 20.25H5.5M3.75 18.5V5.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M7.75 10.35A2.6 2.6 0 0 1 10.35 7.75L13.65 7.75A2.6 2.6 0 0 1 16.25 10.35L16.25 13.65A2.6 2.6 0 0 1 13.65 16.25L10.35 16.25A2.6 2.6 0 0 1 7.75 13.65Z" })
        ]
      }
    )
  ] });
});
export {
  IconGroupObjects
};
