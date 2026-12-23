/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-heart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-heart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heart .h{animation:pxi-heart-h .9s}@keyframes pxi-heart-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.13);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:scale(.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heart .s{animation:pxi-heart-s .9s}@keyframes pxi-heart-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(-.9px,-.9px) scale(1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(-.5px,-.5px) scale(1.1)}78%{transform:none}}}.pxi-heart .h{transform-box:view-box;transform-origin:12px 12.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeart = forwardRef(function IconHeart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-heart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-heart ${className}` : "pxi pxi-heart",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 20.6C11.5 20.6 11.1 20.4 10.7 20.1C5.7 16.4 2.4 13.3 2.4 9.1C2.4 6 4.7 3.6 7.6 3.6C9.4 3.6 11 4.5 12 6C13 4.5 14.6 3.6 16.4 3.6C19.3 3.6 21.6 6 21.6 9.1C21.6 13.3 18.3 16.4 13.3 20.1C12.9 20.4 12.5 20.6 12 20.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M6 9.2C6 8 6.8 7.2 7.9 7.2" })
        ]
      }
    )
  ] });
});
export {
  IconHeart
};
