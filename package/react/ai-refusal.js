/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-refusal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-refusal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-refusal .b{animation:pxi-ai-refusal-b 1s}@keyframes pxi-ai-refusal-b{0%{animation-timing-function:ease-in-out}16%{transform:translateX(-1.8px) rotate(-4deg);animation-timing-function:ease-in-out}32%{transform:translateX(1.6px) rotate(4deg);animation-timing-function:ease-in-out}48%{transform:translateX(-1.2px) rotate(-3deg);animation-timing-function:ease-in-out}64%{transform:translateX(.7px) rotate(1.5deg);animation-timing-function:ease-in-out}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-refusal .s{animation:pxi-ai-refusal-s 1s}@keyframes pxi-ai-refusal-s{0%{stroke-dashoffset:0;opacity:1}10%{stroke-dashoffset:1;opacity:1}11%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-refusal .c{animation:pxi-ai-refusal-c 1s}@keyframes pxi-ai-refusal-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-60deg) scale(.6)}28%{transform:rotate(-60deg) scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(6deg) scale(1.1)}76%{transform:none}}}.pxi-ai-refusal [pathLength]{stroke-dasharray:1}.pxi-ai-refusal .b{transform-box:view-box;transform-origin:12px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiRefusal = forwardRef(function IconAiRefusal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-refusal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-refusal ${className}` : "pxi pxi-ai-refusal",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 8A5 5 0 0 1 7.75 3H16.25A5 5 0 0 1 21.25 8V13.25A5 5 0 0 1 16.25 18.25H10.5L6.6 21.2A.9 .9 0 0 1 5.2 20.5V17.55A5 5 0 0 1 2.75 13.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8.1 10.6a3.9 3.9 0 1 1 7.8 0a3.9 3.9 0 1 1 -7.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M9.3 7.9L14.7 13.3" })
        ] })
      }
    )
  ] });
});
export {
  IconAiRefusal
};
