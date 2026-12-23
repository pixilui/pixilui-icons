/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-http-404{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-http-404 *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-http-404 .o{animation:pxi-http-404-o 1.2s}@keyframes pxi-http-404-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1px) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-5px) rotate(-20deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(11px) rotate(60deg);opacity:0}49%{transform:translateY(-11px) rotate(-60deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{opacity:1}72%{transform:translateY(.8px) rotate(0deg) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-http-404 .a{animation:pxi-http-404-a 1.2s}@keyframes pxi-http-404-a{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateX(1px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(1px) rotate(6deg)}68%{transform:translateX(1px) rotate(6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(-.9px) rotate(-3deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-http-404 .b{animation:pxi-http-404-b 1.2s}@keyframes pxi-http-404-b{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateX(-1px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(-1px) rotate(-6deg)}68%{transform:translateX(-1px) rotate(-6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(.9px) rotate(3deg)}94%{transform:none}}}.pxi-http-404 .a{transform-box:view-box;transform-origin:6px 17.25px}.pxi-http-404 .b{transform-box:view-box;transform-origin:20.5px 17.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHttp404 = forwardRef(function IconHttp4042({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-http-404", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-http-404 ${className}` : "pxi pxi-http-404",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.6 6.75L1.75 13.6A.7 .7 0 0 0 2.35 14.6H7.75M6 11.4V17.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M20.1 6.75L16.25 13.6A.7 .7 0 0 0 16.85 14.6H22.25M20.5 11.4V17.25" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M9.5 9.25A2.5 2.5 0 0 1 12 6.75L12 6.75A2.5 2.5 0 0 1 14.5 9.25L14.5 14.75A2.5 2.5 0 0 1 12 17.25L12 17.25A2.5 2.5 0 0 1 9.5 14.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconHttp404
};
