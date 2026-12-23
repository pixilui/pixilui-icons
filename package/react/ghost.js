/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ghost{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ghost *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ghost .g{animation:pxi-ghost-g 1s}@keyframes pxi-ghost-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(1px) skewX(4deg) scale(1.04,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(-2.4px) skewX(-5deg) scale(.97,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-1.6px) skewX(3deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(.3px) skewX(-1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ghost .e{animation:pxi-ghost-e 1s}@keyframes pxi-ghost-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.8px) scale(1,.4)}34%{transform:translateY(.8px) scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-.6px) scale(1.1,1.5)}66%{transform:scale(1.1,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-ghost .g{transform-box:view-box;transform-origin:12px 12px}.pxi-ghost .e{transform-box:view-box;transform-origin:12px 10.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGhost = forwardRef(function IconGhost2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ghost", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ghost ${className}` : "pxi pxi-ghost",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 10.5A7.75 7.75 0 0 1 19.75 10.5V20.1A1 1 0 0 1 18.1 20.85L15.9 19L12.7 21.6A1.1 1.1 0 0 1 11.3 21.6L8.1 19L5.9 20.85A1 1 0 0 1 4.25 20.1Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M9.25 10V11.5M14.75 10V11.5" })
        ] })
      }
    )
  ] });
});
export {
  IconGhost
};
