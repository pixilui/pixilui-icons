/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ping{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ping *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ping .n{animation:pxi-ping-n 1.1s}@keyframes pxi-ping-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(-2px) scale(.8,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translate(11.4px,-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateX(11.6px) scale(.8,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}74%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(-2px) scale(.8,1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ping .b{animation:pxi-ping-b 1.1s}@keyframes pxi-ping-b{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{transform:translateX(1.2px) rotate(3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ping .a{animation:pxi-ping-a 1.1s}@keyframes pxi-ping-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(-1px) rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:none}72%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(-1.2px) rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ping .t{animation:pxi-ping-t 1.1s}@keyframes pxi-ping-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateX(3px);opacity:0}78%{transform:translateX(3px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateX(0);opacity:1}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPing = forwardRef(function IconPing2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ping", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ping ${className}` : "pxi pxi-ping",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 7V17" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M21.5 7V17" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M5.25 12a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M11.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12.25 12L12.26 12M14.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.25 12L15.26 12M17.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.25 12L18.26 12" })
        ]
      }
    )
  ] });
});
export {
  IconPing
};
