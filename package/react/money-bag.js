/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-money-bag{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-money-bag *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-money-bag .b{animation:pxi-money-bag-b 1s}@keyframes pxi-money-bag-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.6px) scale(1.08,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-2px) rotate(-6deg) scale(.94,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.6px) scale(1.12,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(.97,1.04)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-money-bag .t{animation:pxi-money-bag-t 1s}@keyframes pxi-money-bag-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(3deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-money-bag .s{animation:pxi-money-bag-s 1s}@keyframes pxi-money-bag-s{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.2,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(.95,1.1)}94%{transform:none}}}.pxi-money-bag .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-money-bag .t{transform-box:view-box;transform-origin:12px 7.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMoneyBag = forwardRef(function IconMoneyBag2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-money-bag", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-money-bag ${className}` : "pxi pxi-money-bag",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M9 7.25L7 3.35A.9 .9 0 0 1 7.8 2.1H16.2A.9 .9 0 0 1 17 3.35L15 7.25" }),
          /* @__PURE__ */ jsx("path", { d: "M9 7.25H15C18.4 9.8 20.75 13.2 20.75 16.6A4.9 4.9 0 0 1 15.9 21.5H8.1A4.9 4.9 0 0 1 3.25 16.6C3.25 13.2 5.6 9.8 9 7.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M14.04 12.79C13.71 11.93 12.95 11.5 12 11.5C10.77 11.5 9.96 12.12 9.96 13.02C9.96 15.16 14.14 13.83 14.14 15.92C14.14 16.87 13.23 17.3 12 17.3C10.96 17.3 10.15 16.87 9.77 16.02" })
        ] })
      }
    )
  ] });
});
export {
  IconMoneyBag
};
