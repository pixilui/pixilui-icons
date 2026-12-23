/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-abacus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-abacus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-abacus .f{animation:pxi-abacus-f 1s}@keyframes pxi-abacus-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(12deg)}40%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-11deg)}74%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-abacus .a{animation:pxi-abacus-a 1s}@keyframes pxi-abacus-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(4px)}58%{transform:translateX(4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-.6px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-abacus .b{animation:pxi-abacus-b 1s}@keyframes pxi-abacus-b{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateX(.8px)}58%{transform:translateX(.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-abacus .c{animation:pxi-abacus-c 1s}@keyframes pxi-abacus-c{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(-.6px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-abacus .d{animation:pxi-abacus-d 1s}@keyframes pxi-abacus-d{0%,14%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateX(-4px)}66%{transform:translateX(-4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateX(.6px)}98%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAbacus = forwardRef(function IconAbacus2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-abacus", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-abacus ${className}` : "pxi pxi-abacus",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 6A3.5 3.5 0 0 1 6.5 2.5L17.5 2.5A3.5 3.5 0 0 1 21 6L21 18A3.5 3.5 0 0 1 17.5 21.5L6.5 21.5A3.5 3.5 0 0 1 3 18Z" }),
          /* @__PURE__ */ jsx("path", { d: "M3 8.75H21M3 15.25H21" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7.25 7L7.25 10.5M10 7L10 10.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.75 7L16.75 10.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7.25 13.5L7.25 17" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M14 13.5L14 17M16.75 13.5L16.75 17" })
        ] })
      }
    )
  ] });
});
export {
  IconAbacus
};
