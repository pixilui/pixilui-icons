/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-clapperboard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-clapperboard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clapperboard .a{animation:pxi-clapperboard-a .9s}@keyframes pxi-clapperboard-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:rotate(-21deg)}36%{transform:rotate(-21deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clapperboard .b{animation:pxi-clapperboard-b .9s}@keyframes pxi-clapperboard-b{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1px) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-.2px)}86%{transform:none}}}.pxi-clapperboard .a{transform-box:view-box;transform-origin:3.4px 9px}.pxi-clapperboard .b{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconClapperboard = forwardRef(function IconClapperboard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-clapperboard", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-clapperboard ${className}` : "pxi pxi-clapperboard",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 12.75A3 3 0 0 1 5.75 9.75L18.25 9.75A3 3 0 0 1 21.25 12.75L21.25 18A3 3 0 0 1 18.25 21L5.75 21A3 3 0 0 1 2.75 18Z" }),
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 5.8A1.2 1.2 0 0 1 3.95 4.6L20.05 4.6A1.2 1.2 0 0 1 21.25 5.8L21.25 7.8A1.2 1.2 0 0 1 20.05 9L3.95 9A1.2 1.2 0 0 1 2.75 7.8Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.4 4.6L7.4 9M15.6 4.6L13.6 9" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconClapperboard
};
