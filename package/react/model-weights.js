/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-model-weights{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-model-weights *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-weights .k{animation:pxi-model-weights-k 1.1s}@keyframes pxi-model-weights-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.4px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-2px) rotate(-11deg) scale(.97,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.5px) scale(1.1,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(.98,1.03)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-weights .s{animation:pxi-model-weights-s 1.1s}@keyframes pxi-model-weights-s{0%,52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(90deg) scale(1.18)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-model-weights .k{transform-box:view-box;transform-origin:12px 21.5px}.pxi-model-weights .s{transform-box:view-box;transform-origin:12px 15px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconModelWeights = forwardRef(function IconModelWeights2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-model-weights", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-model-weights ${className}` : "pxi pxi-model-weights",
        children: /* @__PURE__ */ jsxs("g", { className: "k", children: [
          /* @__PURE__ */ jsx("path", { d: "M7.9 9.3L7.1 5.4A2.4 2.4 0 0 1 9.45 2.5H14.55A2.4 2.4 0 0 1 16.9 5.4L16.1 9.3" }),
          /* @__PURE__ */ jsx("path", { d: "M7.5 21.5A7.5 7.5 0 0 1 7.9 9.3A7.6 7.6 0 0 1 16.1 9.3A7.5 7.5 0 0 1 16.5 21.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 11.9Q12.62 14.38 15.1 15Q12.62 15.62 12 18.1Q11.38 15.62 8.9 15Q11.38 14.38 12 11.9Z" })
        ] })
      }
    )
  ] });
});
export {
  IconModelWeights
};
