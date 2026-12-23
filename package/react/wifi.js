/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-wifi{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wifi *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wifi .d{animation:pxi-wifi-d .9s}@keyframes pxi-wifi-d{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(2)}48%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wifi .a{animation:pxi-wifi-a .9s}@keyframes pxi-wifi-a{0%,8%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(1.5px) scale(.8);opacity:0}21%,30%{transform:translateY(2px) scale(.45);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}54%{transform:translateY(-.7px) scale(1.05)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wifi .b{animation:pxi-wifi-b .9s}@keyframes pxi-wifi-b{0%,4%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}17%{transform:translateY(1.5px) scale(.8);opacity:0}18%,40%{transform:translateY(2px) scale(.45);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{opacity:1}65%{transform:translateY(-.7px) scale(1.05)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wifi .c{animation:pxi-wifi-c .9s}@keyframes pxi-wifi-c{0%,0%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(1.5px) scale(.8);opacity:0}15%,50%{transform:translateY(2px) scale(.45);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}57%{opacity:1}76%{transform:translateY(-.7px) scale(1.05)}94%{transform:none}}}.pxi-wifi .a{transform-box:view-box;transform-origin:12px 19px}.pxi-wifi .b{transform-box:view-box;transform-origin:12px 19px}.pxi-wifi .c{transform-box:view-box;transform-origin:12px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWifi = forwardRef(function IconWifi2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-wifi", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-wifi ${className}` : "pxi pxi-wifi",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.4 19a0.6 0.6 0 1 1 1.2 0a0.6 0.6 0 1 1 -1.2 0ZM11.7 19a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 19L12.01 19" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.6 15.7A4.9 4.9 0 0 1 15.4 15.7" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.4 12.4A9.5 9.5 0 0 1 18.6 12.4" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.25 9A14.1 14.1 0 0 1 21.75 9" })
        ]
      }
    )
  ] });
});
export {
  IconWifi
};
