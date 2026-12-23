/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bag-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bag-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bag-check .b{animation:pxi-bag-check-b .95s}@keyframes pxi-bag-check-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.07,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-1.8px) scale(.97,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.4px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bag-check .h{animation:pxi-bag-check-h .95s}@keyframes pxi-bag-check-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.02,.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(.96,1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.02,.9)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bag-check .k{animation:pxi-bag-check-k .95s}@keyframes pxi-bag-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}}.pxi-bag-check [pathLength]{stroke-dasharray:1}.pxi-bag-check .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-bag-check .h{transform-box:view-box;transform-origin:12px 7.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBagCheck = forwardRef(function IconBagCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bag-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bag-check ${className}` : "pxi pxi-bag-check",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.59 9.08A2 2 0 0 1 6.58 7.25H17.42A2 2 0 0 1 19.41 9.08L20.17 17.69A3.5 3.5 0 0 1 16.68 21.5H7.32A3.5 3.5 0 0 1 3.83 17.69Z" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M8.25 7.25V6A3.75 3.75 0 0 1 15.75 6V7.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M8.58 14.59L10.74 16.67A0.4 0.4 0 0 0 11.32 16.63L15.42 11.64" })
        ]
      }
    )
  ] });
});
export {
  IconBagCheck
};
