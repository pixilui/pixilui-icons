/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-carrot{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-carrot *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-carrot .w{animation:pxi-carrot-w 1s}@keyframes pxi-carrot-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translate(.8px,-.8px)}20%{transform:translate(-.6px,.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translate(1px,-1px)}38%{transform:translate(-1.6px,1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translate(1.6px,-1.6px) rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(-3deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-carrot .l{animation:pxi-carrot-l 1s}@keyframes pxi-carrot-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(1.12)}20%{transform:scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1.14)}38%{transform:scale(.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:rotate(-8deg) scale(1.18);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-carrot .w{transform-box:view-box;transform-origin:10px 14px}.pxi-carrot .l{transform-box:view-box;transform-origin:15.25px 8.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCarrot = forwardRef(function IconCarrot2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-carrot", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-carrot ${className}` : "pxi pxi-carrot",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M13.75 7.4A4.6 4.6 0 0 1 16.6 10.25C17.2 12 16.4 13.9 14.75 14.7L4.6 20.6A1 1 0 0 1 3.4 19.4L9.3 9.25C10.1 7.6 12 6.8 13.75 7.4Z" }),
          /* @__PURE__ */ jsx("path", { d: "M10.25 10.75L12 12.5M8.25 15.25L9.75 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M15.25 8.75C14.6 6.2 15 4.4 16.5 2.75M15.25 8.75C17.8 9.4 19.6 9 21.25 7.5M15.25 8.75L20 4" })
        ] })
      }
    )
  ] });
});
export {
  IconCarrot
};
