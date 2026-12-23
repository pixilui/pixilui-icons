/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-music{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-music *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-music .n{animation:pxi-ai-music-n .9s}@keyframes pxi-ai-music-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1.2px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-3.4px) rotate(-9deg) scale(.97,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.8px) rotate(0deg) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1.8px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.3px) scale(1.02,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-music .s{animation:pxi-ai-music-s .9s}@keyframes pxi-ai-music-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(2px) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-1.4px) rotate(90deg) scale(1.15);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(1px) rotate(90deg) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:rotate(180deg) scale(1.12)}100%{transform:rotate(180deg)}}}.pxi-ai-music .n{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiMusic = forwardRef(function IconAiMusic2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-music", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-music ${className}` : "pxi pxi-ai-music",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "n", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.75 18.25V6.6A1.75 1.75 0 0 1 10.1 4.9L12.5 4.35" }),
            /* @__PURE__ */ jsx("path", { d: "M19.5 11.5V15.75" }),
            /* @__PURE__ */ jsx("path", { d: "M3.25 18.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M14 15.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.4 1.5Q19.34 4.46 22.3 5.4Q19.34 6.34 18.4 9.3Q17.46 6.34 14.5 5.4Q17.46 4.46 18.4 1.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiMusic
};
