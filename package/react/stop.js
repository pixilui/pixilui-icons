/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stop{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stop *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stop .s{animation:pxi-stop-s .75s}@keyframes pxi-stop-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-3px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.6px) rotate(0deg) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.8px) scale(.98,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}82%{transform:translateY(.1px) scale(1.02,.98);animation-timing-function:cubic-bezier(.23,1,.32,1)}}}.pxi-stop .s{transform-box:view-box;transform-origin:12px 19.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStop = forwardRef(function IconStop2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stop", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stop ${className}` : "pxi pxi-stop",
        children: /* @__PURE__ */ jsx("path", { className: "s", d: "M4.5 8.5A4 4 0 0 1 8.5 4.5L15.5 4.5A4 4 0 0 1 19.5 8.5L19.5 15.5A4 4 0 0 1 15.5 19.5L8.5 19.5A4 4 0 0 1 4.5 15.5Z" })
      }
    )
  ] });
});
export {
  IconStop
};
