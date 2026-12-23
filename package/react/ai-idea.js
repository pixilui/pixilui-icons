/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-idea{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-idea *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-idea .d{animation:pxi-ai-idea-d .52s calc(var(--i)*110ms)}@keyframes pxi-ai-idea-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(2px) scale(0)}26%{transform:translateY(3px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.6px) scale(1.5)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-idea .c{animation:pxi-ai-idea-c .95s}@keyframes pxi-ai-idea-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.3);opacity:0}17%,32%{transform:translateY(4px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}60%{transform:translateY(-.6px) scale(1.08)}80%{transform:scale(.98)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-idea .s{animation:pxi-ai-idea-s .95s}@keyframes pxi-ai-idea-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}52%{transform:rotate(-150deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:rotate(8deg) scale(1.35)}92%{transform:scale(.98)}}}.pxi-ai-idea .c{transform-box:view-box;transform-origin:9px 15px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiIdea = forwardRef(function IconAiIdea2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-idea", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-idea ${className}` : "pxi pxi-ai-idea",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M3.7 20a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4 20L4.01 20" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M5.5 16.75a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M10.5 13.9A4.2 4.2 0 0 1 8.6 6.4A4.9 4.9 0 0 1 17.7 5.1A4.6 4.6 0 0 1 18.6 13.8C17.6 14.7 16.2 14.9 15 14.4C13.7 15 12 14.9 10.5 13.9Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M14.4 6.4Q15.1 8.6 17.3 9.3Q15.1 10 14.4 12.2Q13.7 10 11.5 9.3Q13.7 8.6 14.4 6.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiIdea
};
