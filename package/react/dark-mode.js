/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dark-mode{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dark-mode *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dark-mode .s{animation:pxi-dark-mode-s 1.2s}@keyframes pxi-dark-mode-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-3px,4px) scale(.3);opacity:0}44%{transform:translate(-2px,3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}72%{transform:translate(.4px,-.4px) rotate(40deg) scale(1.1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dark-mode .r{animation:pxi-dark-mode-r 1.2s}@keyframes pxi-dark-mode-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-120deg)}44%{transform:rotate(-120deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(60deg)}100%{transform:rotate(60deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dark-mode .m{animation:pxi-dark-mode-m 1.2s}@keyframes pxi-dark-mode-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-dark-mode .m{transform-box:view-box;transform-origin:11px 13px}.pxi-dark-mode .s{transform-box:view-box;transform-origin:17.75px 6.25px}.pxi-dark-mode .r{transform-box:view-box;transform-origin:17.75px 6.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDarkMode = forwardRef(function IconDarkMode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dark-mode", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dark-mode ${className}` : "pxi pxi-dark-mode",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M19.6 15.4A8.6 8.6 0 1 1 8.9 4.5A6.9 6.9 0 0 0 19.6 15.4Z" }),
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M16 6.25a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M17.75 2L17.75 2.01M21.43 4.12L21.42 4.13M21.43 8.38L21.42 8.37M17.75 10.5L17.75 10.49M14.07 8.38L14.08 8.37M14.07 4.12L14.08 4.13" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconDarkMode
};
