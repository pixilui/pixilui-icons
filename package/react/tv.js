/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tv{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tv *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tv .b{animation:pxi-tv-b .95s}@keyframes pxi-tv-b{0%{animation-timing-function:ease-in-out}8%{transform:rotate(-5deg);animation-timing-function:ease-in-out}18%{transform:rotate(5deg);animation-timing-function:ease-in-out}28%{transform:rotate(-4deg);animation-timing-function:ease-in-out}38%{transform:rotate(2deg);animation-timing-function:ease-in-out}48%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tv .a{animation:pxi-tv-a .95s}@keyframes pxi-tv-a{0%{animation-timing-function:ease-in-out}8%{transform:skewX(22deg);animation-timing-function:ease-in-out}18%{transform:skewX(-22deg);animation-timing-function:ease-in-out}28%{transform:skewX(16deg);animation-timing-function:ease-in-out}38%{transform:skewX(-10deg);animation-timing-function:ease-in-out}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tv .l{animation:pxi-tv-l .95s}@keyframes pxi-tv-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(1.4,0)}40%{transform:scale(0,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.5,.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.12,1.15)}90%{transform:none}}}.pxi-tv .b{transform-box:view-box;transform-origin:12px 20.5px}.pxi-tv .a{transform-box:view-box;transform-origin:12px 7px}.pxi-tv .l{transform-box:view-box;transform-origin:12.2px 13.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTv = forwardRef(function IconTv2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tv", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tv ${className}` : "pxi pxi-tv",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 11A4 4 0 0 1 6.5 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16.5A4 4 0 0 1 17.5 20.5L6.5 20.5A4 4 0 0 1 2.5 16.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M7.5 2.75L12 7L16.5 2.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10.08 12.72A1.1 1.1 0 0 1 11.72 11.76L13.57 12.79A1.1 1.1 0 0 1 13.57 14.71L11.72 15.74A1.1 1.1 0 0 1 10.08 14.78Z" })
        ]
      }
    )
  ] });
});
export {
  IconTv
};
