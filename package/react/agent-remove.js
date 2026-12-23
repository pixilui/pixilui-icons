/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-remove .h{animation:pxi-agent-remove-h 1s}@keyframes pxi-agent-remove-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-1.4px) scale(.97,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(4.6px) scale(1.08,.5)}52%{transform:translateY(4.6px) scale(1.08,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.8px) scale(.98,1.05)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-remove .s{animation:pxi-agent-remove-s 1s}@keyframes pxi-agent-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(-5px) scale(1.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-5px) scale(1.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.8px)}90%{transform:none}}}.pxi-agent-remove .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentRemove = forwardRef(function IconAgentRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-remove ${className}` : "pxi pxi-agent-remove",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M14.5 18H21.25" })
        ]
      }
    )
  ] });
});
export {
  IconAgentRemove
};
