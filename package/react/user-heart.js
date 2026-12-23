/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-heart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-heart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-heart .k{animation:pxi-user-heart-k .95s}@keyframes pxi-user-heart-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.4)}38%{transform:scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.28)}72%{transform:scale(.96)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-heart .h{animation:pxi-user-heart-h .95s}@keyframes pxi-user-heart-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-1.8px)}38%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.4px)}74%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserHeart = forwardRef(function IconUserHeart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-heart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-heart ${className}` : "pxi pxi-user-heart",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M17.6 21.25C16.98 21.25 13.7 19.07 13.7 16.89C13.7 15.56 14.64 14.7 15.65 14.7C16.51 14.7 17.21 15.17 17.6 15.95C17.99 15.17 18.69 14.7 19.55 14.7C20.56 14.7 21.5 15.56 21.5 16.89C21.5 19.07 18.22 21.25 17.6 21.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconUserHeart
};
