/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-coins{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-coins *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-coins .a{animation:pxi-coins-a .95s}@keyframes pxi-coins-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.6px) scale(1.03,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-3.6px) rotate(-12deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(.9px) rotate(0deg) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-coins .c{animation:pxi-coins-c .95s}@keyframes pxi-coins-c{0%,18%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(.6px) scale(1.03,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-6px) rotate(14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.9px) rotate(0deg) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-coins .b{animation:pxi-coins-b .95s}@keyframes pxi-coins-b{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(.8px) scale(1.03,.94)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-coins .d{animation:pxi-coins-d .95s}@keyframes pxi-coins-d{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.8px) scale(1.03,.94)}86%{transform:none}}}.pxi-coins .b{transform-box:view-box;transform-origin:9px 18px}.pxi-coins .d{transform-box:view-box;transform-origin:15.5px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCoins = forwardRef(function IconCoins2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-coins", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-coins ${className}` : "pxi pxi-coins",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 6A6.25 3 0 1 1 15.25 6A6.25 3 0 1 1 2.75 6Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 6V10.5C2.75 12 5 13.4 8 13.5M2.75 10.5V15C2.75 16.5 5 17.9 8 18" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.75 12.75A5.75 2.75 0 1 1 21.25 12.75A5.75 2.75 0 1 1 9.75 12.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M9.75 12.75V18.25C9.75 19.8 12.3 21 15.5 21C18.7 21 21.25 19.8 21.25 18.25V12.75M15.25 6V7.5" })
        ]
      }
    )
  ] });
});
export {
  IconCoins
};
