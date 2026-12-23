/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-if-else{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-if-else *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-if-else .d{animation:pxi-if-else-d 1.2s}@keyframes pxi-if-else-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-.6px) rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(.6px) rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-2deg)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-if-else .l{animation:pxi-if-else-l 1.2s}@keyframes pxi-if-else-l{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}15%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{opacity:1}42%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-if-else .a{animation:pxi-if-else-a 1.2s}@keyframes pxi-if-else-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-5px);opacity:0}22%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}46%{transform:translateY(.8px)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-if-else .r{animation:pxi-if-else-r 1.2s}@keyframes pxi-if-else-r{0%,46%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{stroke-dashoffset:-1;opacity:1}53%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}80%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-if-else .b{animation:pxi-if-else-b 1.2s}@keyframes pxi-if-else-b{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-5px);opacity:0}60%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{opacity:1}82%{transform:translateY(.8px)}95%{transform:none}}}.pxi-if-else [pathLength]{stroke-dasharray:1}.pxi-if-else .d{transform-box:view-box;transform-origin:12px 8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconIfElse = forwardRef(function IconIfElse2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-if-else", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-if-else ${className}` : "pxi pxi-if-else",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M10.87 3.38A1.6 1.6 0 0 1 13.13 3.38L16.62 6.87A1.6 1.6 0 0 1 16.62 9.13L13.13 12.62A1.6 1.6 0 0 1 10.87 12.62L7.38 9.13A1.6 1.6 0 0 1 7.38 6.87Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M6.25 8H5.5A1.5 1.5 0 0 0 4 9.5V19.4" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M1.4 18.15L3.36 20.11A0.9 0.9 0 0 0 4.64 20.11L6.6 18.15" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M17.75 8H18.5A1.5 1.5 0 0 1 20 9.5V19.4" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17.4 18.15L19.36 20.11A0.9 0.9 0 0 0 20.64 20.11L22.6 18.15" })
        ]
      }
    )
  ] });
});
export {
  IconIfElse
};
