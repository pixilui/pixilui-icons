/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-star-rating{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-star-rating *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-star-rating .a{animation:pxi-star-rating-a 1.15s}@keyframes pxi-star-rating-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.2);opacity:0}20%{transform:rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{opacity:1}44%{transform:rotate(8deg) scale(1.14)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-star-rating .b{animation:pxi-star-rating-b 1.15s}@keyframes pxi-star-rating-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.2);opacity:0}34%{transform:rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}60%{transform:translateY(-.8px) rotate(8deg) scale(1.14)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-star-rating .c{animation:pxi-star-rating-c 1.15s}@keyframes pxi-star-rating-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.2);opacity:0}50%{transform:rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}76%{transform:rotate(8deg) scale(1.14)}92%{transform:none}}}.pxi-star-rating .a{transform-box:view-box;transform-origin:5px 16.2px}.pxi-star-rating .b{transform-box:view-box;transform-origin:12px 9px}.pxi-star-rating .c{transform-box:view-box;transform-origin:19px 16.2px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStarRating = forwardRef(function IconStarRating2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-star-rating", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-star-rating ${className}` : "pxi pxi-star-rating",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.55 13.41A0.5 0.5 0 0 1 5.45 13.41L5.94 14.4A0.4 0.4 0 0 0 6.24 14.61L7.33 14.77A0.5 0.5 0 0 1 7.6 15.63L6.81 16.39A0.4 0.4 0 0 0 6.7 16.75L6.89 17.83A0.5 0.5 0 0 1 6.16 18.36L5.19 17.85A0.4 0.4 0 0 0 4.81 17.85L3.84 18.36A0.5 0.5 0 0 1 3.11 17.83L3.3 16.75A0.4 0.4 0 0 0 3.19 16.39L2.4 15.63A0.5 0.5 0 0 1 2.67 14.77L3.76 14.61A0.4 0.4 0 0 0 4.06 14.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M11.28 4.65A0.8 0.8 0 0 1 12.72 4.65L13.45 6.13A0.6 0.6 0 0 0 13.9 6.46L15.53 6.7A0.8 0.8 0 0 1 15.97 8.06L14.79 9.21A0.6 0.6 0 0 0 14.62 9.75L14.9 11.37A0.8 0.8 0 0 1 13.74 12.21L12.28 11.45A0.6 0.6 0 0 0 11.72 11.45L10.26 12.21A0.8 0.8 0 0 1 9.1 11.37L9.38 9.75A0.6 0.6 0 0 0 9.21 9.21L8.03 8.06A0.8 0.8 0 0 1 8.47 6.7L10.1 6.46A0.6 0.6 0 0 0 10.55 6.13Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M18.55 13.41A0.5 0.5 0 0 1 19.45 13.41L19.94 14.4A0.4 0.4 0 0 0 20.24 14.61L21.33 14.77A0.5 0.5 0 0 1 21.6 15.63L20.81 16.39A0.4 0.4 0 0 0 20.7 16.75L20.89 17.83A0.5 0.5 0 0 1 20.16 18.36L19.19 17.85A0.4 0.4 0 0 0 18.81 17.85L17.84 18.36A0.5 0.5 0 0 1 17.11 17.83L17.3 16.75A0.4 0.4 0 0 0 17.19 16.39L16.4 15.63A0.5 0.5 0 0 1 16.67 14.77L17.76 14.61A0.4 0.4 0 0 0 18.06 14.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconStarRating
};
