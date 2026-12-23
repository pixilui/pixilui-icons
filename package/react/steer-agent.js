/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-steer-agent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-steer-agent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-steer-agent .a{animation:pxi-steer-agent-a 1.05s}@keyframes pxi-steer-agent-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-.6px) rotate(7deg)}26%{transform:translateX(-.6px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-steer-agent .o{animation:pxi-steer-agent-o 1.05s}@keyframes pxi-steer-agent-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-3px);opacity:.2}36%{transform:translateX(-3px);opacity:.2;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(1.4px);opacity:1}82%{transform:none}}}.pxi-steer-agent .a{transform-box:view-box;transform-origin:3px 18.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSteerAgent = forwardRef(function IconSteerAgent2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-steer-agent", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-steer-agent ${className}` : "pxi pxi-steer-agent",
        children: [
          /* @__PURE__ */ jsx("path", { className: "o", d: "M13.5 18.5H14.5M18.5 18.5H19.5" }),
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 18.5H7.5C13.5 18.5 10.5 7 16.5 7H20.5" }),
            /* @__PURE__ */ jsx("path", { d: "M17.85 3.6L20.61 6.36A0.9 0.9 0 0 1 20.61 7.64L17.85 10.4" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconSteerAgent
};
