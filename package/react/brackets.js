/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-brackets{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brackets *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brackets .a{animation:pxi-brackets-a .75s}@keyframes pxi-brackets-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-.8px)}82%{transform:translateX(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brackets .b{animation:pxi-brackets-b .75s}@keyframes pxi-brackets-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.8px)}82%{transform:translateX(-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brackets .l{animation:pxi-brackets-l .75s}@keyframes pxi-brackets-l{0%,22%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.4,1)}84%{transform:scale(.96,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrackets = forwardRef(function IconBrackets2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brackets", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brackets ${className}` : "pxi pxi-brackets",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.5 3L5.5 3A2 2 0 0 0 3.5 5L3.5 19A2 2 0 0 0 5.5 21L8.5 21" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.5 3L18.5 3A2 2 0 0 1 20.5 5L20.5 19A2 2 0 0 1 18.5 21L15.5 21" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M9.5 12H14.5" })
        ]
      }
    )
  ] });
});
export {
  IconBrackets
};
