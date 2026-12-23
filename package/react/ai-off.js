/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-off .l{animation:pxi-ai-off-l .9s}@keyframes pxi-ai-off-l{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}27%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-off .s{animation:pxi-ai-off-s .9s}@keyframes pxi-ai-off-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-14deg) scale(1.1)}32%{transform:rotate(-14deg) scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:rotate(6deg) scale(.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.03)}88%{transform:none}}}.pxi-ai-off [pathLength]{stroke-dasharray:1}.pxi-ai-off .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiOff = forwardRef(function IconAiOff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-off", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-off ${className}` : "pxi pxi-ai-off",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.3 8.6C7.2 10.2 5.3 11.2 2.75 12C8.6 13.8 10.2 15.4 12 21.25C12.8 18.7 13.6 17 14.9 15.8M10 5.9C10.8 4.5 11.4 4 12 2.75C13.8 8.6 15.4 10.2 21.25 12C20 12.4 18.9 12.8 18 13.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3.5 3.5L20.5 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconAiOff
};
