/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-highlighter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-highlighter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-highlighter .h{animation:pxi-highlighter-h .9s}@keyframes pxi-highlighter-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-3px,1px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(6px,1px) rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translate(-.4px,-.5px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-highlighter .l{animation:pxi-highlighter-l .9s}@keyframes pxi-highlighter-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}}.pxi-highlighter [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHighlighter = forwardRef(function IconHighlighter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-highlighter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-highlighter ${className}` : "pxi pxi-highlighter",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M16.21 1.48A1.6 1.6 0 0 1 18.46 1.28L20.45 2.95A1.6 1.6 0 0 1 20.65 5.2L15.25 11.64A1.6 1.6 0 0 1 13 11.84L11 10.16A1.6 1.6 0 0 1 10.81 7.91Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.41 9.98A0.7 0.7 0 0 1 10.49 9.73L13.51 12.27A0.7 0.7 0 0 1 13.45 13.38L10.78 15.18A0.7 0.7 0 0 1 9.93 15.13L8.29 13.76A0.7 0.7 0 0 1 8.09 12.93Z" }),
            /* @__PURE__ */ jsx("path", { d: "M8.03 13.55L6.11 15.85L8.06 16.31L10.18 15.35" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M4 21.25H20" })
        ]
      }
    )
  ] });
});
export {
  IconHighlighter
};
