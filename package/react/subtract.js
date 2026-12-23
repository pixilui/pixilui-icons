/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-subtract{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-subtract *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-subtract .b{animation:pxi-subtract-b .95s}@keyframes pxi-subtract-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(2px,2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translate(-3.4px,-3.4px)}48%{transform:translate(-3.4px,-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translate(1px,1px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-subtract .a{animation:pxi-subtract-a .95s}@keyframes pxi-subtract-a{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translate(-1.4px,-1.4px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(.6px,.6px) rotate(2deg)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSubtract = forwardRef(function IconSubtract2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-subtract", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-subtract ${className}` : "pxi pxi-subtract",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.75 8.25V6.5A4 4 0 0 0 11.75 2.5H6.5A4 4 0 0 0 2.5 6.5V11.75A4 4 0 0 0 6.5 15.75H8.25V11.25A3 3 0 0 1 11.25 8.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M19 9.1A3.5 3.5 0 0 1 21.5 12M21.5 15.25V17.75M21.3 20A3.5 3.5 0 0 1 18.5 21.5M15.5 21.5H13M10 21.1A3.5 3.5 0 0 1 8.4 18.75" })
        ]
      }
    )
  ] });
});
export {
  IconSubtract
};
