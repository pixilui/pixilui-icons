/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hallucination{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hallucination *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hallucination .b{animation:pxi-hallucination-b 1s}@keyframes pxi-hallucination-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:skewX(14deg) scale(.96,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:skewX(-13deg) scale(1.04,.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:skewX(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:skewX(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hallucination .w{animation:pxi-hallucination-w 1s}@keyframes pxi-hallucination-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateY(-1.4px) rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(1.4px) rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-.8px) rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-hallucination [pathLength]{stroke-dasharray:1}.pxi-hallucination .b{transform-box:view-box;transform-origin:12px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHallucination = forwardRef(function IconHallucination2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hallucination", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hallucination ${className}` : "pxi pxi-hallucination",
        children: [
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", d: "M7.5 11.25C9 9 10.5 9 12 10.75C13.5 12.5 15 12.5 16.5 10.25" })
        ]
      }
    )
  ] });
});
export {
  IconHallucination
};
