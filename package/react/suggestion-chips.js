/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-suggestion-chips{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-suggestion-chips *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-suggestion-chips .a{animation:pxi-suggestion-chips-a 1.1s}@keyframes pxi-suggestion-chips-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-2px);opacity:0}18%{transform:translateX(-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{opacity:1}44%{transform:translateX(.8px)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-suggestion-chips .b{animation:pxi-suggestion-chips-b 1.1s}@keyframes pxi-suggestion-chips-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(.95,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.04)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-suggestion-chips .c{animation:pxi-suggestion-chips-c 1.1s}@keyframes pxi-suggestion-chips-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-2px);opacity:0}32%{transform:translateX(-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}58%{transform:translateX(.8px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-suggestion-chips .t{animation:pxi-suggestion-chips-t 1.1s}@keyframes pxi-suggestion-chips-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1.2px) scale(.6,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:none}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-suggestion-chips .r{animation:pxi-suggestion-chips-r 1.1s}@keyframes pxi-suggestion-chips-r{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(1.2px)}90%{transform:none}}}.pxi-suggestion-chips .t{transform-box:view-box;transform-origin:9.25px 13.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSuggestionChips = forwardRef(function IconSuggestionChips2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-suggestion-chips", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-suggestion-chips ${className}` : "pxi pxi-suggestion-chips",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.25 5A2.75 2.75 0 0 1 5 2.25L11 2.25A2.75 2.75 0 0 1 13.75 5L13.75 5A2.75 2.75 0 0 1 11 7.75L5 7.75A2.75 2.75 0 0 1 2.25 5Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.25 13.25A2.75 2.75 0 0 1 8 10.5L19 10.5A2.75 2.75 0 0 1 21.75 13.25L21.75 13.25A2.75 2.75 0 0 1 19 16L8 16A2.75 2.75 0 0 1 5.25 13.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.25 20.6A1.85 1.85 0 0 1 4.1 18.75L9.4 18.75A1.85 1.85 0 0 1 11.25 20.6L11.25 20.65A1.85 1.85 0 0 1 9.4 22.5L4.1 22.5A1.85 1.85 0 0 1 2.25 20.65Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M9.25 13.25H15" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M17.5 12.15L18.32 12.97A0.4 0.4 0 0 1 18.32 13.53L17.5 14.35" })
        ]
      }
    )
  ] });
});
export {
  IconSuggestionChips
};
