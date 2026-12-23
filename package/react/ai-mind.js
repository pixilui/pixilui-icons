/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-mind{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-mind *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-mind .s{animation:pxi-ai-mind-s 1s}@keyframes pxi-ai-mind-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-40deg) scale(.35)}26%{transform:rotate(-40deg) scale(.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(100deg) scale(1.15)}80%{transform:rotate(88deg)}94%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-mind .h{animation:pxi-ai-mind-h 1s}@keyframes pxi-ai-mind-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.6px) rotate(7deg)}28%{transform:translateY(.6px) rotate(7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-.6px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(1deg)}94%{transform:none}}}.pxi-ai-mind .s{transform-box:view-box;transform-origin:10.9px 10.3px}.pxi-ai-mind .h{transform-box:view-box;transform-origin:11px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiMind = forwardRef(function IconAiMind2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-mind", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-mind ${className}` : "pxi pxi-ai-mind",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M8.25 21.5V18.4C5.2 17 3 14 3 10.5A8 8 0 0 1 11 2.5C15.3 2.5 18.7 5.7 19 9.9L20.75 13A.95 .95 0 0 1 19.95 14.4H18.75V16A2.75 2.75 0 0 1 16 18.75H14.5V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M10.9 5.7Q11.82 9.38 15.5 10.3Q11.82 11.22 10.9 14.9Q9.98 11.22 6.3 10.3Q9.98 9.38 10.9 5.7Z" })
        ] })
      }
    )
  ] });
});
export {
  IconAiMind
};
