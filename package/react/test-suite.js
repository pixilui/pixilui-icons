/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-test-suite{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-test-suite *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-suite .a{animation:pxi-test-suite-a 1.15s}@keyframes pxi-test-suite-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,16%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}17%{opacity:1}32%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-suite .b{animation:pxi-test-suite-b 1.15s}@keyframes pxi-test-suite-b{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,32%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}33%{opacity:1}48%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-suite .c{animation:pxi-test-suite-c 1.15s}@keyframes pxi-test-suite-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(.2);opacity:0}50%{transform:rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{opacity:1}72%{transform:rotate(8deg) scale(1.25)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-suite .x{animation:pxi-test-suite-x 1.15s}@keyframes pxi-test-suite-x{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-suite .y{animation:pxi-test-suite-y 1.15s}@keyframes pxi-test-suite-y{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-suite .z{animation:pxi-test-suite-z 1.15s}@keyframes pxi-test-suite-z{0%,52%{transform:none;animation-timing-function:ease-in-out}60%{transform:translateX(-1.2px);animation-timing-function:ease-in-out}68%{transform:translateX(1.2px);animation-timing-function:ease-in-out}76%{transform:translateX(-.8px);animation-timing-function:ease-in-out}84%{transform:translateX(.4px);animation-timing-function:ease-in-out}92%{transform:none}}}.pxi-test-suite [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTestSuite = forwardRef(function IconTestSuite2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-test-suite", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-test-suite ${className}` : "pxi pxi-test-suite",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M2.81 5.14L4.37 6.64A0.4 0.4 0 0 0 4.95 6.61L7.99 2.91" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M2.81 12.14L4.37 13.64A0.4 0.4 0 0 0 4.95 13.61L7.99 9.91" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3.6 17.2L7.2 20.8M7.2 17.2L3.6 20.8" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M12 5H21" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M12 12H18.5" }),
          /* @__PURE__ */ jsx("path", { className: "z", d: "M12 19H20" })
        ]
      }
    )
  ] });
});
export {
  IconTestSuite
};
