/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-done{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-done *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-done .h{animation:pxi-agent-done-h .95s}@keyframes pxi-agent-done-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1.4px) scale(1.07,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-3.4px) scale(.96,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(1px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.5px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-done .e{animation:pxi-agent-done-e .95s}@keyframes pxi-agent-done-e{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-1px) scale(1.5,.5)}50%{transform:translateY(-1px) scale(1.5,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-done .k{animation:pxi-agent-done-k .95s}@keyframes pxi-agent-done-k{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,48%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}49%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-agent-done [pathLength]{stroke-dasharray:1}.pxi-agent-done .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentDone = forwardRef(function IconAgentDone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-done", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-done ${className}` : "pxi pxi-agent-done",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { className: "h", d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M14.4 18.6L16.69 20.8A0.4 0.4 0 0 0 17.27 20.77L21.6 15.5" })
        ]
      }
    )
  ] });
});
export {
  IconAgentDone
};
