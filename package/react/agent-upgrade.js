/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-upgrade{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-upgrade *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-upgrade .u{animation:pxi-agent-upgrade-u .95s}@keyframes pxi-agent-upgrade-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.4px) scale(1.05,.85);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-7px);opacity:0}37%{transform:translateY(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateY(-1px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-upgrade .h{animation:pxi-agent-upgrade-h .95s}@keyframes pxi-agent-upgrade-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.4px) scale(1.05,.82)}28%{transform:scale(1.05,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.02,1.09);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(.99,.98)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-upgrade .e{animation:pxi-agent-upgrade-e .95s}@keyframes pxi-agent-upgrade-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1,.4)}28%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.2,1.6)}80%{transform:none}}}.pxi-agent-upgrade .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentUpgrade = forwardRef(function IconAgentUpgrade2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-upgrade", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-upgrade ${className}` : "pxi pxi-agent-upgrade",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M17.9 21.75V15.25M15 17.75L17.55 15.24A0.5 0.5 0 0 1 18.25 15.24L20.8 17.75" })
        ]
      }
    )
  ] });
});
export {
  IconAgentUpgrade
};
