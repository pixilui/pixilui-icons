/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-humidity{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-humidity *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-humidity .d{animation:pxi-humidity-d .95s}@keyframes pxi-humidity-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(4px);opacity:0}17%,20%{transform:translateY(-6px) scale(.85,1.1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{opacity:1}40%{transform:translateY(.6px) scale(1.18,.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.92,1.1)}72%{transform:scale(1.04,.97)}88%{transform:none}}}.pxi-humidity .d{transform-box:view-box;transform-origin:12px 21.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHumidity = forwardRef(function IconHumidity2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-humidity", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-humidity ${className}` : "pxi pxi-humidity",
        children: /* @__PURE__ */ jsxs("g", { className: "d", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 2.5C12 2.5 4.75 9 4.75 14.4A7.25 7.25 0 0 0 19.25 14.4C19.25 9 12 2.5 12 2.5Z" }),
          /* @__PURE__ */ jsx("path", { d: "M14.4 12.1L9.6 16.9" }),
          /* @__PURE__ */ jsx("path", { d: "M9.45 12.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.75 12.4L9.76 12.4M13.95 16.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.25 16.6L14.26 16.6" })
        ] })
      }
    )
  ] });
});
export {
  IconHumidity
};
