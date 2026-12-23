/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-server-error{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-server-error *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-error .t{animation:pxi-server-error-t .9s}@keyframes pxi-server-error-t{0%{animation-timing-function:ease-in-out}9%{transform:translateX(2.2px);animation-timing-function:ease-in-out}19%{transform:translateX(-2.2px);animation-timing-function:ease-in-out}29%{transform:translateX(1.6px);animation-timing-function:ease-in-out}39%{transform:translateX(-.9px);animation-timing-function:ease-in-out}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-error .b{animation:pxi-server-error-b .9s}@keyframes pxi-server-error-b{0%{animation-timing-function:ease-in-out}9%{transform:translateX(-2px);animation-timing-function:ease-in-out}19%{transform:translateX(2px);animation-timing-function:ease-in-out}29%{transform:translateX(-1.5px);animation-timing-function:ease-in-out}39%{transform:translateX(.8px);animation-timing-function:ease-in-out}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-error .e{animation:pxi-server-error-e .9s}@keyframes pxi-server-error-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-3.4px)}34%{transform:translateY(-3.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(1px) scale(1.1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-error .d{animation:pxi-server-error-d .9s}@keyframes pxi-server-error-d{0%{animation-timing-function:steps(1)}10%{transform:scale(0);animation-timing-function:steps(1)}22%{transform:scale(1);animation-timing-function:steps(1)}34%{transform:scale(0);animation-timing-function:steps(1)}46%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconServerError = forwardRef(function IconServerError2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-server-error", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-server-error ${className}` : "pxi pxi-server-error",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.25 5.75A2.75 2.75 0 0 1 6 3L18 3A2.75 2.75 0 0 1 20.75 5.75L20.75 7.75A2.75 2.75 0 0 1 18 10.5L6 10.5A2.75 2.75 0 0 1 3.25 7.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M6.7 6.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 6.75L7.01 6.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 21H6.25A3 3 0 0 1 3.25 18V16.5A3 3 0 0 1 6.25 13.5H12" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M6.7 17.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 17.25L7.01 17.25" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { d: "M17.75 13.5V17.5" }),
            /* @__PURE__ */ jsx("path", { d: "M17.45 21a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.75 21L17.76 21" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconServerError
};
