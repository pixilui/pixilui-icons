/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-inline-suggestion{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-inline-suggestion *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inline-suggestion .g{animation:pxi-inline-suggestion-g 1.1s}@keyframes pxi-inline-suggestion-g{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateX(-3px);opacity:0}26%{transform:translateX(-3px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(0);opacity:1}74%{transform:translateX(0);opacity:1}100%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inline-suggestion .k{animation:pxi-inline-suggestion-k 1.1s}@keyframes pxi-inline-suggestion-k{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(1.4px) scale(.96,.9)}64%{transform:translateY(1.4px) scale(.96,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-.5px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inline-suggestion .c{animation:pxi-inline-suggestion-c 1.1s}@keyframes pxi-inline-suggestion-c{0%{animation-timing-function:steps(1)}10%{opacity:0;animation-timing-function:steps(1)}24%{opacity:1;animation-timing-function:steps(1)}38%{opacity:0;animation-timing-function:steps(1)}50%{opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.8px)}80%{transform:translateX(0)}100%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inline-suggestion .a{animation:pxi-inline-suggestion-a 1.1s}@keyframes pxi-inline-suggestion-a{0%,58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.18,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-inline-suggestion .a{transform-box:view-box;transform-origin:2.5px 7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconInlineSuggestion = forwardRef(function IconInlineSuggestion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-inline-suggestion", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-inline-suggestion ${className}` : "pxi pxi-inline-suggestion",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 7H9" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12 3.5V10.5" }),
          /* @__PURE__ */ jsx("path", { className: "g", d: "M15.1 7a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.4 7L15.41 7M18.1 7a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.4 7L18.41 7M20.9 7a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM21.2 7L21.21 7" }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.75 16.5A2.5 2.5 0 0 1 10.25 14L19 14A2.5 2.5 0 0 1 21.5 16.5L21.5 18.75A2.5 2.5 0 0 1 19 21.25L10.25 21.25A2.5 2.5 0 0 1 7.75 18.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11.25 17.6H17.5M15.6 15.9L17.4 17.4A.3 .3 0 0 1 17.4 17.85L15.6 19.3" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconInlineSuggestion
};
