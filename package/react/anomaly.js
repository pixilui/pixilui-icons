/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-anomaly{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-anomaly *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-anomaly .o{animation:pxi-anomaly-o 1.1s}@keyframes pxi-anomaly-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translate(-1.4px,3px);animation-timing-function:ease-in-out}22%{transform:translate(-.6px,2.4px);animation-timing-function:ease-in-out}30%{transform:translate(-1.8px,3.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translate(.8px,-1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(-.2px,.3px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-anomaly .r{animation:pxi-anomaly-r 1.1s}@keyframes pxi-anomaly-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.3);opacity:0}44%{transform:scale(1.2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{opacity:1}62%{transform:scale(.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.06)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-anomaly .n{animation:pxi-anomaly-n 1.1s}@keyframes pxi-anomaly-n{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.2)}74%{transform:none}}}.pxi-anomaly .r{transform-box:view-box;transform-origin:17px 9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAnomaly = forwardRef(function IconAnomaly2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-anomaly", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-anomaly ${className}` : "pxi pxi-anomaly",
        children: [
          /* @__PURE__ */ jsx("path", { className: "n", d: "M4.2 5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 5L4.51 5" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M9.7 5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10 5L10.01 5" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M4.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 12L4.51 12" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M9.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10 12L10.01 12" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M4.2 19a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 19L4.51 19" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M9.7 19a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10 19L10.01 19" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M16.7 19a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17 19L17.01 19" }),
          /* @__PURE__ */ jsxs("g", { className: "o", children: [
            /* @__PURE__ */ jsx("path", { d: "M16.7 9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17 9L17.01 9" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M12.25 9a4.75 4.75 0 1 1 9.5 0a4.75 4.75 0 1 1 -9.5 0Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAnomaly
};
