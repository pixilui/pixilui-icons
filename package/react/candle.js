/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-candle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-candle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candle .f{animation:pxi-candle-f 1.1s}@keyframes pxi-candle-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:skewX(-26deg) scale(.9,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:skewX(-40deg) scale(.3,.15)}36%{transform:skewX(0deg) scale(.2,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:skewX(8deg) scale(1.15,1.18);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:skewX(-8deg) scale(.94,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:skewX(3deg) scale(1.02,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candle .c{animation:pxi-candle-c 1.1s}@keyframes pxi-candle-c{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.03,.96)}72%{transform:none}}}.pxi-candle .f{transform-box:view-box;transform-origin:12px 9.25px}.pxi-candle .c{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCandle = forwardRef(function IconCandle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-candle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-candle ${className}` : "pxi pxi-candle",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.75 13A2 2 0 0 1 9.75 11L14.25 11A2 2 0 0 1 16.25 13L16.25 19.5A2 2 0 0 1 14.25 21.5L9.75 21.5A2 2 0 0 1 7.75 19.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 11V9.25M12.75 11V13.5A1.75 1.75 0 0 0 16.25 13.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12 2.5C13.5 4 14.5 5.25 14.5 6.75A2.5 2.5 0 0 1 9.5 6.75C9.5 5.25 10.5 4 12 2.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconCandle
};
