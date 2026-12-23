/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-repeat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-repeat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repeat .a{animation:pxi-repeat-a .85s}@keyframes pxi-repeat-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}48%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repeat .u{animation:pxi-repeat-u .85s}@keyframes pxi-repeat-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(2.6px);opacity:0}15%,34%{transform:translateX(-5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{opacity:1}52%{transform:translateX(1.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repeat .b{animation:pxi-repeat-b .85s}@keyframes pxi-repeat-b{0%,14%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{stroke-dashoffset:-1;opacity:1}30.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}64%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repeat .v{animation:pxi-repeat-v .85s}@keyframes pxi-repeat-v{0%,14%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateX(-2.6px);opacity:0}29%,50%{transform:translateX(5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{opacity:1}68%{transform:translateX(-1.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateX(.3px)}}}.pxi-repeat [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRepeat = forwardRef(function IconRepeat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-repeat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-repeat ${className}` : "pxi pxi-repeat",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M3.5 11.5V10A4.25 4.25 0 0 1 7.75 5.75H19.75" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M17 2.75L19.61 5.16A0.8 0.8 0 0 1 19.61 6.34L17 8.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M20.5 12.5L20.5 14A4.25 4.25 0 0 1 16.25 18.25L4.25 18.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M7 21.25L4.39 18.84A0.8 0.8 0 0 1 4.39 17.66L7 15.25" })
        ]
      }
    )
  ] });
});
export {
  IconRepeat
};
