/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-search .l{animation:pxi-agent-search-l 1.1s}@keyframes pxi-agent-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-9px,-3.6px)}34%{transform:translate(-9px,-3.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(-3px,-3.6px)}66%{transform:translate(-3px,-3.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translate(.4px,.3px)}97%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-search .e{animation:pxi-agent-search-e 1.1s}@keyframes pxi-agent-search-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-1.6px) scale(1.2,1.5)}34%{transform:translateX(-1.6px) scale(1.2,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(1.6px) scale(1.2,1.5)}66%{transform:translateX(1.6px) scale(1.2,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-search .h{animation:pxi-agent-search-h 1.1s}@keyframes pxi-agent-search-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-agent-search .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentSearch = forwardRef(function IconAgentSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-search ${className}` : "pxi pxi-agent-search",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M14 17.1a3.1 3.1 0 1 1 6.2 0a3.1 3.1 0 1 1 -6.2 0ZM19.33 19.33L21.73 21.73" })
        ]
      }
    )
  ] });
});
export {
  IconAgentSearch
};
