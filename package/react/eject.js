/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-eject{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-eject *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eject .a{animation:pxi-eject-a .85s}@keyframes pxi-eject-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.6px) scale(1.08,.62);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(-3px) scale(.94,1.14);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.6px) scale(1.03,.95)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eject .l{animation:pxi-eject-l .85s}@keyframes pxi-eject-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1px) scale(1.05,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-.8px) scale(.85,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}}.pxi-eject .a{transform-box:view-box;transform-origin:12px 14.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEject = forwardRef(function IconEject2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-eject", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-eject ${className}` : "pxi pxi-eject",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.76 5.52A1.6 1.6 0 0 1 13.24 5.52L18.63 12.14A1.6 1.6 0 0 1 17.38 14.75L6.62 14.75A1.6 1.6 0 0 1 5.37 12.14Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M4 19.75H20" })
        ]
      }
    )
  ] });
});
export {
  IconEject
};
