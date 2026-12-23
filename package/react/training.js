/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-training{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-training *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-training .c{animation:pxi-training-c .95s}@keyframes pxi-training-c{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}23%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-training .d{animation:pxi-training-d .62s calc(var(--i)*110ms)}@keyframes pxi-training-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-5px) scale(.4);opacity:0}21%,30%{transform:translateY(-6px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{opacity:1}60%{transform:translateY(2px) scale(1.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-1px)}100%{transform:translateY(0)}}}.pxi-training [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTraining = forwardRef(function IconTraining2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-training", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-training ${className}` : "pxi pxi-training",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 3L3 17.5A3.5 3.5 0 0 0 6.5 21L21 21" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M6.75 6C8.5 13 12 16.5 20 17" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M11.2 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.5 6.25L11.51 6.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M14.45 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.75 9.25L14.76 9.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M18.2 11.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.5 11.75L18.51 11.75" })
        ]
      }
    )
  ] });
});
export {
  IconTraining
};
