/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-search .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 60ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-search .l{animation:pxi-ai-search-o .7s ease-in-out}:is([data-working],[aria-busy=true]) .pxi-ai-search .l{animation:pxi-ai-search-o 1.1s ease-in-out infinite}@keyframes pxi-ai-search-o{25%{transform:translate(-1.6px,-1px)}50%{transform:translate(0,-2px)}75%{transform:translate(1.6px,-1px)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}[data-pxi-paused] .pxi-ai-search *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiSearch = forwardRef(function IconAiSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-search", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-ai-search ${className}` : "pxi pxi-ai-search",
        children: /* @__PURE__ */ jsxs("g", { className: "l", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 10.75a7.25 7.25 0 1 1 14.5 0a7.25 7.25 0 1 1 -14.5 0ZM16.25 16.25L20.75 20.75" }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M10.75 7.35Q11.57 9.93 14.15 10.75Q11.57 11.57 10.75 14.15Q9.93 11.57 7.35 10.75Q9.93 9.93 10.75 7.35Z" }) })
        ] })
      }
    )
  ] });
});
export {
  IconAiSearch
};
