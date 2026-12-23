/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-best-of-n{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-best-of-n *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-best-of-n .b{animation:pxi-best-of-n-b 1.1s}@keyframes pxi-best-of-n-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(3px)}30%{transform:translateY(3px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.3px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-best-of-n .a{animation:pxi-best-of-n-a .56s calc(var(--i)*110ms)}@keyframes pxi-best-of-n-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-3.2px)}40%{transform:translateY(-3.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-best-of-n .s{animation:pxi-best-of-n-s 1.1s}@keyframes pxi-best-of-n-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(5px) scale(.2);opacity:0}44%{transform:translateY(5px) rotate(-120deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translateY(-.8px) rotate(10deg) scale(1.2)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBestOfN = forwardRef(function IconBestOfN2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-best-of-n", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-best-of-n ${className}` : "pxi pxi-best-of-n",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M2.25 14.3A1.8 1.8 0 0 1 4.05 12.5L5.7 12.5A1.8 1.8 0 0 1 7.5 14.3L7.5 19.7A1.8 1.8 0 0 1 5.7 21.5L4.05 21.5A1.8 1.8 0 0 1 2.25 19.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M16.5 14.3A1.8 1.8 0 0 1 18.3 12.5L19.95 12.5A1.8 1.8 0 0 1 21.75 14.3L21.75 19.7A1.8 1.8 0 0 1 19.95 21.5L18.3 21.5A1.8 1.8 0 0 1 16.5 19.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.4 12.05A1.8 1.8 0 0 1 11.2 10.25L12.85 10.25A1.8 1.8 0 0 1 14.65 12.05L14.65 19.7A1.8 1.8 0 0 1 12.85 21.5L11.2 21.5A1.8 1.8 0 0 1 9.4 19.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 1Q12.86 3.74 15.6 4.6Q12.86 5.46 12 8.2Q11.14 5.46 8.4 4.6Q11.14 3.74 12 1Z" })
        ]
      }
    )
  ] });
});
export {
  IconBestOfN
};
