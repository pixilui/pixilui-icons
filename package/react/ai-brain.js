/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-brain{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-brain *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-brain .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 120ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-brain .h{animation:pxi-ai-brain-part .6s}:is([data-working],[aria-busy=true]) .pxi-ai-brain .h{animation:pxi-ai-brain-part 1.4s ease-in-out infinite}@keyframes pxi-ai-brain-part{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateX(calc(var(--s)*1.8px))}65%{transform:translateX(calc(var(--s)*-.3px))}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}[data-pxi-paused] .pxi-ai-brain *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiBrain = forwardRef(function IconAiBrain2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-brain", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-brain ${className}` : "pxi pxi-ai-brain",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", style: { "--s": "-1" }, d: "M12 5.1A3 3 0 0 0 6.35 6.15A3.6 3.6 0 0 0 3.5 11.35A3.7 3.7 0 0 0 4.9 17.1A3.75 3.75 0 0 0 9.4 20.6A3 3 0 0 0 12 18.9" }),
          /* @__PURE__ */ jsx("path", { className: "h", style: { "--s": "1" }, d: "M12 5.1A3 3 0 0 1 17.65 6.15A3.6 3.6 0 0 1 20.5 11.35A3.7 3.7 0 0 1 19.1 17.1A3.75 3.75 0 0 1 14.6 20.6A3 3 0 0 1 12 18.9" }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M12 8.25Q12.9 11.1 15.75 12Q12.9 12.9 12 15.75Q11.1 12.9 8.25 12Q11.1 11.1 12 8.25Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconAiBrain
};
