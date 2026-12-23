/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-logs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-logs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-logs .r{animation:pxi-logs-r .9s}@keyframes pxi-logs-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-6px);opacity:0}19%{transform:translateY(0);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-logs .d{animation:pxi-logs-d .66s calc(var(--i)*110ms)}@keyframes pxi-logs-d{0%,24%{transform:none;animation-timing-function:steps(1)}25%{transform:scale(0)}26%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.6)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-logs .l{animation:pxi-logs-l .66s calc(var(--i)*110ms)}@keyframes pxi-logs-l{0%,24%{stroke-dashoffset:0;opacity:1;animation-timing-function:steps(1)}25%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}86%{stroke-dashoffset:0;opacity:1}}}.pxi-logs [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLogs = forwardRef(function IconLogs2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-logs", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-logs ${className}` : "pxi pxi-logs",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M3.95 5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.25 5L4.26 5" }),
            /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M8.5 5L20.5 5" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M3.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.25 12L4.26 12" }),
            /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M8.5 12L16.5 12" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M3.95 19a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.25 19L4.26 19" }),
            /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "2" }, d: "M8.5 19L18.75 19" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconLogs
};
