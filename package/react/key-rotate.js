/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-key-rotate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-key-rotate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-rotate .k{animation:pxi-key-rotate-k 1.05s}@keyframes pxi-key-rotate-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-40deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(392deg) scale(1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(353deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-rotate .a{animation:pxi-key-rotate-a 1.05s}@keyframes pxi-key-rotate-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-380deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(-356deg)}100%{transform:rotate(-360deg)}}}.pxi-key-rotate .k{transform-box:view-box;transform-origin:12px 12px}.pxi-key-rotate .a{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconKeyRotate = forwardRef(function IconKeyRotate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-key-rotate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-key-rotate ${className}` : "pxi pxi-key-rotate",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.25 15.25a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11.3 12.7L18.25 5.75M15.5 8.5L17.75 10.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.25 9.75A9.25 9.25 0 0 1 11.5 2.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M20.75 14.25A9.25 9.25 0 0 1 12.5 21.25" })
        ]
      }
    )
  ] });
});
export {
  IconKeyRotate
};
