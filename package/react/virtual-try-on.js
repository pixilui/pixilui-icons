/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-virtual-try-on{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-virtual-try-on *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-virtual-try-on .t{animation:pxi-virtual-try-on-t 1.05s}@keyframes pxi-virtual-try-on-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(-1.6px) rotate(-5deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(8px) rotate(14deg);opacity:0}35%{transform:translateX(-8px) rotate(-14deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}66%{transform:translateX(1.2px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.3px) rotate(-2deg)}97%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-virtual-try-on .s{animation:pxi-virtual-try-on-s 1.05s}@keyframes pxi-virtual-try-on-s{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(96deg)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-virtual-try-on .t{transform-box:view-box;transform-origin:12px 3px}.pxi-virtual-try-on .s{transform-box:view-box;transform-origin:12px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVirtualTryOn = forwardRef(function IconVirtualTryOn2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-virtual-try-on", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-virtual-try-on ${className}` : "pxi pxi-virtual-try-on",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M9 2.9A3.2 3.2 0 0 0 15 2.9L20.9 5.6A1.6 1.6 0 0 1 21.7 7.6L20.4 10.6A1.2 1.2 0 0 1 18.8 11.2L17.75 10.75V18.5A3 3 0 0 1 14.75 21.5H9.25A3 3 0 0 1 6.25 18.5V10.75L5.2 11.2A1.2 1.2 0 0 1 3.6 10.6L2.3 7.6A1.6 1.6 0 0 1 3.1 5.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 10.5Q12.7 13.3 15.5 14Q12.7 14.7 12 17.5Q11.3 14.7 8.5 14Q11.3 13.3 12 10.5Z" })
        ] })
      }
    )
  ] });
});
export {
  IconVirtualTryOn
};
