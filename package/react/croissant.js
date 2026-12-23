/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-croissant{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-croissant *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-croissant .c{animation:pxi-croissant-c 1.1s}@keyframes pxi-croissant-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(-385deg) scale(1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(-352deg)}86%{transform:rotate(-362deg)}100%{transform:rotate(-360deg)}}}.pxi-croissant .c{transform-box:view-box;transform-origin:11.5px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCroissant = forwardRef(function IconCroissant2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-croissant", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-croissant ${className}` : "pxi pxi-croissant",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.6 20.6C2.7 19.6 2.1 17.2 2.6 14.6C3.5 9.2 7.9 4 14 2.9C16.8 2.4 19.7 2.7 20.9 4.6C21.6 5.8 20.6 7.4 19.2 7.5C14.4 7.9 8.9 12.7 7.9 18.9C7.6 20.5 6 21.3 4.6 20.6Z" }),
          /* @__PURE__ */ jsx("path", { d: "M9 5.25L12 10.25M4.4 9.6L9 13.25M14.75 3L15.6 8" })
        ] })
      }
    )
  ] });
});
export {
  IconCroissant
};
