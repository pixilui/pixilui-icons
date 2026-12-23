/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-terminal-split{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-terminal-split *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-terminal-split .w{animation:pxi-terminal-split-w 1.05s}@keyframes pxi-terminal-split-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,0)}24%{transform:scale(1,0);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:scale(1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-terminal-split .f{animation:pxi-terminal-split-f 1.05s}@keyframes pxi-terminal-split-f{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(1px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-terminal-split .a{animation:pxi-terminal-split-a 1.05s}@keyframes pxi-terminal-split-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(5px)}30%{transform:translateX(5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-.8px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-terminal-split .b{animation:pxi-terminal-split-b 1.05s}@keyframes pxi-terminal-split-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-3px);opacity:0}38%{transform:translateX(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}62%{transform:translateX(.8px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-terminal-split .x{animation:pxi-terminal-split-x 1.05s}@keyframes pxi-terminal-split-x{0%,56%{opacity:1;animation-timing-function:steps(1)}62%{opacity:0;animation-timing-function:steps(1)}72%{opacity:1;animation-timing-function:steps(1)}82%{opacity:0;animation-timing-function:steps(1)}90%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-terminal-split .y{animation:pxi-terminal-split-y 1.05s}@keyframes pxi-terminal-split-y{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{opacity:0}56%{opacity:0;animation-timing-function:steps(1)}62%{opacity:1;animation-timing-function:steps(1)}72%{opacity:0;animation-timing-function:steps(1)}82%{opacity:1;animation-timing-function:steps(1)}90%{opacity:1}}}.pxi-terminal-split .w{transform-box:view-box;transform-origin:12px 3.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTerminalSplit = forwardRef(function IconTerminalSplit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-terminal-split", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-terminal-split ${className}` : "pxi pxi-terminal-split",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2 8A4.5 4.5 0 0 1 6.5 3.5L17.5 3.5A4.5 4.5 0 0 1 22 8L22 16A4.5 4.5 0 0 1 17.5 20.5L6.5 20.5A4.5 4.5 0 0 1 2 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M12 3.5V20.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.9 7.4L7.72 9.22A0.4 0.4 0 0 1 7.72 9.78L5.9 11.6" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.9 7.4L17.72 9.22A0.4 0.4 0 0 1 17.72 9.78L15.9 11.6" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M5.75 15.75H8.25" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M15.75 15.75H18.25" })
        ]
      }
    )
  ] });
});
export {
  IconTerminalSplit
};
