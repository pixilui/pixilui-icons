/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-wishlist{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wishlist *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wishlist .b{animation:pxi-wishlist-b 1s}@keyframes pxi-wishlist-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.5px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(.4px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.4px) rotate(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.3px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wishlist .s{animation:pxi-wishlist-s 1s}@keyframes pxi-wishlist-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.18)}42%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.16)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wishlist .h{animation:pxi-wishlist-h 1s}@keyframes pxi-wishlist-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.94,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1.04,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(.96,1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-wishlist .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-wishlist .h{transform-box:view-box;transform-origin:12px 7.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWishlist = forwardRef(function IconWishlist2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-wishlist", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-wishlist ${className}` : "pxi pxi-wishlist",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.59 9.08A2 2 0 0 1 6.58 7.25H17.42A2 2 0 0 1 19.41 9.08L20.17 17.69A3.5 3.5 0 0 1 16.68 21.5H7.32A3.5 3.5 0 0 1 3.83 17.69Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.25 7.25V6A3.75 3.75 0 0 1 15.75 6V7.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 17.07C11.5 17.07 8.9 15.33 8.9 13.59C8.9 12.54 9.64 11.86 10.45 11.86C11.13 11.86 11.69 12.23 12 12.85C12.31 12.23 12.87 11.86 13.55 11.86C14.36 11.86 15.1 12.54 15.1 13.59C15.1 15.33 12.5 17.07 12 17.07Z" })
        ] })
      }
    )
  ] });
});
export {
  IconWishlist
};
