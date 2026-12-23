/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bicycle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bicycle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bicycle .b{animation:pxi-bicycle-b 1.05s}@keyframes pxi-bicycle-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1.6px) rotate(3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(1px,-1.6px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(1.2px,.4px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(.4px) rotate(-2deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bicycle .u{animation:pxi-bicycle-u 1.05s}@keyframes pxi-bicycle-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:rotate(310deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bicycle .v{animation:pxi-bicycle-v 1.05s}@keyframes pxi-bicycle-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:rotate(310deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:rotate(360deg)}}}.pxi-bicycle .b{transform-box:view-box;transform-origin:12px 16px}.pxi-bicycle .u{transform-box:view-box;transform-origin:5.75px 16px}.pxi-bicycle .v{transform-box:view-box;transform-origin:18.25px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBicycle = forwardRef(function IconBicycle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bicycle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bicycle ${className}` : "pxi pxi-bicycle",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsxs("g", { className: "u", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.15 16a3.6 3.6 0 1 1 7.2 0a3.6 3.6 0 1 1 -7.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M5.75 16V14.6" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "v", children: [
            /* @__PURE__ */ jsx("path", { d: "M14.65 16a3.6 3.6 0 1 1 7.2 0a3.6 3.6 0 1 1 -7.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M18.25 16V14.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M5.75 16L9 9.5H15.4L11.75 16H5.75M9.5 9L11.75 16M18.25 16L14.75 5.75H17.25M7.75 7H10.25" })
        ] })
      }
    )
  ] });
});
export {
  IconBicycle
};
