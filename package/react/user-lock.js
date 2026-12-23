/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-lock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-lock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-lock .s{animation:pxi-user-lock-s .85s}@keyframes pxi-user-lock-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1.7px) rotate(16deg)}44%{transform:translateY(-1.7px) rotate(16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.3px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-lock .k{animation:pxi-user-lock-k .85s}@keyframes pxi-user-lock-k{0%,52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.8px) scale(1.06,.94)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-lock .h{animation:pxi-user-lock-h .85s}@keyframes pxi-user-lock-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-.7px,.7px)}48%{transform:translate(-.7px,.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.8px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-lock .b{animation:pxi-user-lock-b .85s}@keyframes pxi-user-lock-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.02,.94)}48%{transform:scale(1.02,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(.98,1.05)}86%{transform:none}}}.pxi-user-lock .b{transform-box:view-box;transform-origin:10.75px 20.75px}.pxi-user-lock .s{transform-box:view-box;transform-origin:15.55px 16.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserLock = forwardRef(function IconUserLock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-lock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-lock ${className}` : "pxi pxi-user-lock",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 20.75C2.75 17 5.8 14.4 10 14.2" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.75 18.4A1.9 1.9 0 0 1 15.65 16.5L19.85 16.5A1.9 1.9 0 0 1 21.75 18.4L21.75 20.1A1.9 1.9 0 0 1 19.85 22L15.65 22A1.9 1.9 0 0 1 13.75 20.1Z" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M15.55 16.5V15.25A2.2 2.2 0 0 1 19.95 15.25V16.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconUserLock
};
