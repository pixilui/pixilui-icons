/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-earbuds{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-earbuds *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-earbuds .a{animation:pxi-earbuds-a 1s}@keyframes pxi-earbuds-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-2.4px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(.6px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(1px) rotate(5deg)}50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-1.4px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateY(.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-earbuds .b{animation:pxi-earbuds-b 1s}@keyframes pxi-earbuds-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(.6px) rotate(-2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-2.4px) rotate(14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.6px) rotate(-2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.6px) rotate(3deg)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEarbuds = forwardRef(function IconEarbuds2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-earbuds", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-earbuds ${className}` : "pxi pxi-earbuds",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.75 13V18.75A1.75 1.75 0 0 1 6.25 18.75V12.4A3.9 3.9 0 1 1 9.75 7.6V13" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.25 13V18.75A1.75 1.75 0 0 0 17.75 18.75V12.4A3.9 3.9 0 1 0 14.25 7.6V13" })
        ]
      }
    )
  ] });
});
export {
  IconEarbuds
};
