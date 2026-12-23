/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bird{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bird *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bird .b{animation:pxi-bird-b 1.05s}@keyframes pxi-bird-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.8px) scale(1.05,.88);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(-2.4px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1.4px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(.6px) rotate(0deg) scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bird .w{animation:pxi-bird-w 1.05s}@keyframes pxi-bird-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-62deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-56deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-bird .w{transform-box:view-box;transform-origin:12.75px 11.25px}.pxi-bird .b{transform-box:view-box;transform-origin:11px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBird = forwardRef(function IconBird2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bird", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bird ${className}` : "pxi pxi-bird",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M16.25 7.5H16.26M21.75 8.25L19.4 6.9A5 5 0 0 0 10.25 8.75V10.5L3 17.25H12.5A7 7 0 0 0 19.5 10.25V10L21.75 8.25M9.5 17.25V21M13.25 17.25V21" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M7 16.75C9.75 15.75 12.25 13.75 12.75 11.25" })
        ] })
      }
    )
  ] });
});
export {
  IconBird
};
