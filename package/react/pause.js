/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pause{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pause *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pause .a{animation:pxi-pause-a .75s}@keyframes pxi-pause-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(1px) skewX(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-.6px) skewX(7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:skewX(-2.5deg)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pause .b{animation:pxi-pause-b .75s}@keyframes pxi-pause-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(1px) skewX(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(-.6px) skewX(7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:skewX(-2.5deg)}90%{transform:none}}}.pxi-pause .a{transform-box:view-box;transform-origin:7.25px 20px}.pxi-pause .b{transform-box:view-box;transform-origin:16.75px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPause = forwardRef(function IconPause2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pause", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pause ${className}` : "pxi pxi-pause",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.75 5.8A1.8 1.8 0 0 1 6.55 4L7.95 4A1.8 1.8 0 0 1 9.75 5.8L9.75 18.2A1.8 1.8 0 0 1 7.95 20L6.55 20A1.8 1.8 0 0 1 4.75 18.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.25 5.8A1.8 1.8 0 0 1 16.05 4L17.45 4A1.8 1.8 0 0 1 19.25 5.8L19.25 18.2A1.8 1.8 0 0 1 17.45 20L16.05 20A1.8 1.8 0 0 1 14.25 18.2Z" })
        ]
      }
    )
  ] });
});
export {
  IconPause
};
