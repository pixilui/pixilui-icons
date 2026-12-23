/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cloud{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud .c{animation:pxi-cloud-c .9s}@keyframes pxi-cloud-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translate(1px,-2px) scale(.96,1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translate(-.6px,-.4px) scale(1.02,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateY(.2px)}}}.pxi-cloud .c{transform-box:view-box;transform-origin:12px 18.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCloud = forwardRef(function IconCloud2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cloud", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cloud ${className}` : "pxi pxi-cloud",
        children: /* @__PURE__ */ jsx("path", { className: "c", d: "M7 18.75A4.75 4.75 0 0 1 6.4 9.3A5.9 5.9 0 0 1 17.9 10.1A4.35 4.35 0 0 1 17.25 18.75Z" })
      }
    )
  ] });
});
export {
  IconCloud
};
