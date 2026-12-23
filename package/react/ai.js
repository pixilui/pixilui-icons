/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 0ms) both}:is([data-working],[aria-busy=true]) .pxi-ai .k{animation:pxi-ai-glow 1.4s ease-in-out calc(var(--i)*.35s) infinite}@keyframes pxi-ai-glow{50%{transform:scale(.8) rotate(-14deg)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}[data-pxi-paused] .pxi-ai *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAi = forwardRef(function IconAi2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai ${className}` : "pxi pxi-ai",
        children: [
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M10 5.25Q11.65 11.85 18.25 13.5Q11.65 15.15 10 21.75Q8.35 15.15 1.75 13.5Q8.35 11.85 10 5.25Z" }) }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "1" }, children: /* @__PURE__ */ jsx("path", { d: "M18.75 1.75Q19.59 4.41 22.25 5.25Q19.59 6.09 18.75 8.75Q17.91 6.09 15.25 5.25Q17.91 4.41 18.75 1.75Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconAi
};
