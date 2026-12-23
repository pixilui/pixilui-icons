/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-relight{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-relight *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-relight .d{animation:pxi-relight-d 1.25s}@keyframes pxi-relight-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(98deg)}46%{transform:rotate(98deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-7deg)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-relight .g{animation:pxi-relight-g 1.25s}@keyframes pxi-relight-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-5px) scale(.9,1)}46%{transform:translateX(-5px) scale(.9,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(.4px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-relight .s{animation:pxi-relight-s 1.25s}@keyframes pxi-relight-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(13.6px,-1px) rotate(90deg) scale(.9)}46%{transform:translate(13.6px,-1px) rotate(90deg) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translate(-.6px,.3px) rotate(-6deg)}95%{transform:none}}}.pxi-relight .d{transform-box:view-box;transform-origin:15px 13.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRelight = forwardRef(function IconRelight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-relight", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-relight ${className}` : "pxi pxi-relight",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M9.25 13.25a5.75 5.75 0 1 1 11.5 0a5.75 5.75 0 1 1 -11.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M18.6 11.6A4 4 0 0 1 13.4 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "g", d: "M10.5 21.75H21.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M3.9 5.6a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0ZM5.6 2.3L5.6 1.5M7.93 3.27L8.5 2.7M8.9 5.6L9.7 5.6M7.93 7.93L8.5 8.5M5.6 8.9L5.6 9.7M3.27 7.93L2.7 8.5M2.3 5.6L1.5 5.6M3.27 3.27L2.7 2.7" })
        ]
      }
    )
  ] });
});
export {
  IconRelight
};
