/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-star{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-star *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-star .s{animation:pxi-star-s .85s}@keyframes pxi-star-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px) scale(1.06,.9);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(-3px) rotate(52deg) scale(.92,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(.6px) rotate(74deg) scale(1.06,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-.3px) rotate(71deg) scale(1)}100%{transform:rotate(72deg)}}}.pxi-star .s{transform-box:view-box;transform-origin:12px 12.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStar = forwardRef(function IconStar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-star", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-star ${className}` : "pxi pxi-star",
        children: /* @__PURE__ */ jsx("path", { className: "s", d: "M10.75 4.52A1.4 1.4 0 0 1 13.25 4.52L14.94 7.91A1 1 0 0 0 15.69 8.46L19.44 9.01A1.4 1.4 0 0 1 20.21 11.4L17.51 14.05A1 1 0 0 0 17.22 14.93L17.85 18.67A1.4 1.4 0 0 1 15.82 20.14L12.46 18.39A1 1 0 0 0 11.54 18.39L8.18 20.14A1.4 1.4 0 0 1 6.15 18.67L6.78 14.93A1 1 0 0 0 6.49 14.05L3.79 11.4A1.4 1.4 0 0 1 4.56 9.01L8.31 8.46A1 1 0 0 0 9.06 7.91Z" })
      }
    )
  ] });
});
export {
  IconStar
};
