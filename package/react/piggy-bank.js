/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-piggy-bank{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-piggy-bank *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-piggy-bank .c{animation:pxi-piggy-bank-c 1s}@keyframes pxi-piggy-bank-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateY(6px) scale(.7,1);opacity:0}31%{transform:translateY(-4px) scale(1);opacity:0}56%{transform:translateY(-4px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{opacity:1}74%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-piggy-bank .p{animation:pxi-piggy-bank-p 1s}@keyframes pxi-piggy-bank-p{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1.08,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-2.4px) rotate(-5deg) scale(.97,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:rotate(0deg) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}.pxi-piggy-bank .p{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPiggyBank = forwardRef(function IconPiggyBank2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-piggy-bank", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-piggy-bank ${className}` : "pxi pxi-piggy-bank",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9 4a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M4 13.5A6 5.5 0 0 1 10 8H13.5C14.6 7.2 15.8 6.75 17.25 6.75V9.25C18.2 9.9 18.9 10.8 19.3 11.75H20.25A1.25 1.25 0 0 1 21.5 13V14.75A1.25 1.25 0 0 1 20.25 16H19.1C18.6 16.9 17.9 17.6 17 18.1V20A1.25 1.25 0 0 1 15.75 21.25H14.75A1.25 1.25 0 0 1 13.5 20V19H10V20A1.25 1.25 0 0 1 8.75 21.25H7.75A1.25 1.25 0 0 1 6.5 20V17.9A5.6 5.6 0 0 1 4 13.5C2.9 13.4 2.25 12.6 2.25 11.5" }),
            /* @__PURE__ */ jsx("path", { d: "M15.2 12.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.5 12.25L15.51 12.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconPiggyBank
};
