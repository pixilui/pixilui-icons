/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-saw{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-saw *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-saw .s{animation:pxi-saw-s 1.05s}@keyframes pxi-saw-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:translate(2.4px,2px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-1.6px,-1.6px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translate(2.4px,2px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-1.4px,-1.4px) rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translate(.8px,.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-saw .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSaw = forwardRef(function IconSaw2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-saw", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-saw ${className}` : "pxi pxi-saw",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsx("path", { d: "M13 14.5L3.9 5.4A1.4 1.4 0 0 1 5.8 3.4L18.1 11.9" }),
          /* @__PURE__ */ jsx("path", { d: "M3.75 5.25L4.5 7.6L6.5 7.9L6.8 9.9L8.8 10.2L9.1 12.2L11.1 12.5L11.4 14.5L13 14.5" }),
          /* @__PURE__ */ jsx("path", { d: "M13 14.5L18.1 11.9L20.9 17.6A2 2 0 0 1 20 20.3L18.7 20.9A2 2 0 0 1 16.1 20ZM16.5 15.75L17.75 18.25" })
        ] })
      }
    )
  ] });
});
export {
  IconSaw
};
