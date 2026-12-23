/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hide{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hide *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hide .e{animation:pxi-hide-e 1.05s}@keyframes pxi-hide-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,-.85)}42%{transform:scale(1,-.85);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:scale(1.03,1.16);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1,.95)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hide .l{animation:pxi-hide-l 1.05s}@keyframes pxi-hide-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.8)}42%{transform:scale(.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}}.pxi-hide .e{transform-box:view-box;transform-origin:12px 11.5px}.pxi-hide .l{transform-box:view-box;transform-origin:12px 13.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHide = forwardRef(function IconHide2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hide", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hide ${className}` : "pxi pxi-hide",
        children: /* @__PURE__ */ jsxs("g", { className: "e", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.5 9C4.9 13 8.2 14.75 12 14.75C15.8 14.75 19.1 13 21.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 15L12 18.75M6.75 13.6L5 16.75M17.25 13.6L19 16.75" })
        ] })
      }
    )
  ] });
});
export {
  IconHide
};
