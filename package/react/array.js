/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-array{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-array *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-array .p{animation:pxi-array-p 1.2s}@keyframes pxi-array-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(6.8px,-.4px)}40%{transform:translateX(6.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(13.6px,-.4px)}68%{transform:translateX(13.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-array .b{animation:pxi-array-b 1.2s}@keyframes pxi-array-b{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-1px) scale(1.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-array .c{animation:pxi-array-c 1.2s}@keyframes pxi-array-c{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1px) scale(1.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-array .a{animation:pxi-array-a 1.2s}@keyframes pxi-array-a{0%,82%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}91%{transform:scale(1.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-array .f{animation:pxi-array-f 1.2s}@keyframes pxi-array-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArray = forwardRef(function IconArray2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-array", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-array ${className}` : "pxi pxi-array",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M1.75 7.85A2.6 2.6 0 0 1 4.35 5.25L19.65 5.25A2.6 2.6 0 0 1 22.25 7.85L22.25 11.15A2.6 2.6 0 0 1 19.65 13.75L4.35 13.75A2.6 2.6 0 0 1 1.75 11.15ZM8.6 5.25V13.75M15.4 5.25V13.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.9 9.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5.2 9.5L5.21 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M11.7 9.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 9.5L12.01 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M18.5 9.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.8 9.5L18.81 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M5.2 17.6L5.2 21M3.3 18.9L4.92 17.28A0.4 0.4 0 0 1 5.48 17.28L7.1 18.9" })
        ]
      }
    )
  ] });
});
export {
  IconArray
};
