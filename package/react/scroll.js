/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-scroll{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scroll *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scroll .x{animation:pxi-scroll-x .95s}@keyframes pxi-scroll-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-6px);opacity:0}19%{transform:translateY(7px);opacity:0;animation-timing-function:linear}24%{opacity:1}34%{transform:translateY(-6px);opacity:0}35%{transform:translateY(8px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translateY(-1px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scroll .t{animation:pxi-scroll-t .95s}@keyframes pxi-scroll-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(9.5px) scale(1,1.15)}46%{transform:translateY(9.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(-.8px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scroll .p{animation:pxi-scroll-p .95s}@keyframes pxi-scroll-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-1.4px)}46%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(.3px)}94%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconScroll = forwardRef(function IconScroll2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-scroll", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-scroll ${className}` : "pxi pxi-scroll",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M2.75 6.75A4.25 4.25 0 0 1 7 2.5L12.5 2.5A4.25 4.25 0 0 1 16.75 6.75L16.75 17.25A4.25 4.25 0 0 1 12.5 21.5L7 21.5A4.25 4.25 0 0 1 2.75 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M6.75 8.5H12.75M6.75 13H10.75" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M20.75 4.5V10" })
        ]
      }
    )
  ] });
});
export {
  IconScroll
};
