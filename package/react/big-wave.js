/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-big-wave{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-big-wave *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-big-wave .w{animation:pxi-big-wave-w 1.2s}@keyframes pxi-big-wave-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-2px) skewX(8deg) scale(.94,.72);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(1px) skewX(-7deg) scale(1.03,1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:skewX(3deg) scale(1.02,.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}93%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-big-wave .b{animation:pxi-big-wave-b 1.2s}@keyframes pxi-big-wave-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-3px) scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(1px) scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-big-wave .w{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBigWave = forwardRef(function IconBigWave2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-big-wave", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-big-wave ${className}` : "pxi pxi-big-wave",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M2 20.75C4 13 7.5 5.25 14 4C18 3.25 21 5.5 21.25 8.5C19.75 7.4 17.75 7.25 16.5 8.5C14.25 10.75 16 15.75 22 16.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.25 20.75H22" })
        ]
      }
    )
  ] });
});
export {
  IconBigWave
};
