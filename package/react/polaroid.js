/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-polaroid{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-polaroid *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-polaroid .c{animation:pxi-polaroid-c 1.1s}@keyframes pxi-polaroid-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}10%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-polaroid .h{animation:pxi-polaroid-h 1.1s}@keyframes pxi-polaroid-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(1,.05);opacity:0}46%{transform:translateY(1px) scale(1,.05);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}78%{transform:translateY(-.3px) scale(1,1.2)}94%{transform:none}}}.pxi-polaroid .c{transform-box:view-box;transform-origin:12px 21.75px}.pxi-polaroid .h{transform-box:view-box;transform-origin:12px 14.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPolaroid = forwardRef(function IconPolaroid2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-polaroid", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-polaroid ${className}` : "pxi pxi-polaroid",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.25 5A2.75 2.75 0 0 1 6 2.25L18 2.25A2.75 2.75 0 0 1 20.75 5L20.75 19A2.75 2.75 0 0 1 18 21.75L6 21.75A2.75 2.75 0 0 1 3.25 19Z" }),
          /* @__PURE__ */ jsx("path", { d: "M6.25 6.65A1.4 1.4 0 0 1 7.65 5.25L16.35 5.25A1.4 1.4 0 0 1 17.75 6.65L17.75 13.85A1.4 1.4 0 0 1 16.35 15.25L7.65 15.25A1.4 1.4 0 0 1 6.25 13.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.4 13.9L9 11.3A0.9 0.9 0 0 1 10.23 11.26L11.64 12.51A0.9 0.9 0 0 0 12.79 12.54L13.45 12.03A0.9 0.9 0 0 1 14.55 12.03L17.6 14.4" })
        ] })
      }
    )
  ] });
});
export {
  IconPolaroid
};
