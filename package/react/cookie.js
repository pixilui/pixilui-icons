/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cookie{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cookie *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cookie .c{animation:pxi-cookie-c .95s}@keyframes pxi-cookie-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-22deg) scale(1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:rotate(16deg) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:rotate(-6deg) scale(1.04)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cookie .a{animation:pxi-cookie-a .95s}@keyframes pxi-cookie-a{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translate(2.4px,-3px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translate(3.4px,7px);opacity:0}61%,74%{transform:translate(-3px,3px) scale(0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{opacity:1}100%{transform:translate(0,0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cookie .b{animation:pxi-cookie-b .95s}@keyframes pxi-cookie-b{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translate(2px,-2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translate(3px,7px);opacity:0}63%,78%{transform:translate(-3px,2px) scale(0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{opacity:1}100%{transform:translate(0,0) scale(1)}}}.pxi-cookie .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCookie = forwardRef(function IconCookie2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cookie", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cookie ${className}` : "pxi pxi-cookie",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.5 2.8A9.25 9.25 0 1 0 21.2 11.5A3.6 3.6 0 0 1 16.9 8A3.9 3.9 0 0 1 12.5 2.8Z" }),
            /* @__PURE__ */ jsx("path", { d: "M8.2 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.5 9.25L8.51 9.25M7.7 14.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 14.5L8.01 14.5M12.45 12.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12.75 12.25L12.76 12.25M13.7 16.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14 16.9L14.01 16.9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M17.2 3.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.5 3.75L17.51 3.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M20.45 6.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.75 6.75L20.76 6.75" })
        ]
      }
    )
  ] });
});
export {
  IconCookie
};
