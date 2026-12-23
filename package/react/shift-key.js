/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shift-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shift-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shift-key .a{animation:pxi-shift-key-a .85s}@keyframes pxi-shift-key-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.2px) scale(1.16,.62)}28%{transform:translateY(1.2px) scale(1.16,.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-4px) scale(.9,1.14);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(.6px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}.pxi-shift-key .a{transform-box:view-box;transform-origin:12px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShiftKey = forwardRef(function IconShiftKey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shift-key", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shift-key ${className}` : "pxi pxi-shift-key",
        children: /* @__PURE__ */ jsx("path", { className: "a", d: "M10.98 3.82A1.4 1.4 0 0 1 13.02 3.82L19.37 10.53A1.02 1.02 0 0 1 18.62 12.25L16.85 12.25A0.6 0.6 0 0 0 16.25 12.85L16.25 18.5A2 2 0 0 1 14.25 20.5L9.75 20.5A2 2 0 0 1 7.75 18.5L7.75 12.85A0.6 0.6 0 0 0 7.15 12.25L5.38 12.25A1.02 1.02 0 0 1 4.63 10.53Z" })
      }
    )
  ] });
});
export {
  IconShiftKey
};
