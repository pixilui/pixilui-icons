/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hot-streak{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hot-streak *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hot-streak .f{animation:pxi-hot-streak-f .95s}@keyframes pxi-hot-streak-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:scale(1.03,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:skewX(7deg) scale(.96,1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:skewX(-7deg) scale(1.02,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:skewX(4deg) scale(.98,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:skewX(-1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hot-streak .i{animation:pxi-hot-streak-i .95s}@keyframes pxi-hot-streak-i{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:scale(1.1,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:skewX(-9deg) scale(.9,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:skewX(9deg) scale(1.05,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:skewX(-5deg) scale(.96,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-hot-streak .f{transform-box:view-box;transform-origin:12px 22px}.pxi-hot-streak .i{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHotStreak = forwardRef(function IconHotStreak2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hot-streak", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hot-streak ${className}` : "pxi pxi-hot-streak",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12 2.25C12.4 5.4 14.3 6.9 16.2 8.9C18 10.8 19.25 12.5 19.25 14.75A7.25 7.25 0 0 1 4.75 14.75C4.75 12.3 5.8 10.6 7.2 9.1C7.6 10.6 8.3 11.4 9.5 11.75C9.2 8.3 9.7 4.6 12 2.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "i", d: "M12 21.75A3 3 0 0 1 9.4 17.25C10 16.25 11.2 15.5 11.6 14.25C13.6 15.2 15 16.9 15 18.75A3 3 0 0 1 12 21.75" })
        ]
      }
    )
  ] });
});
export {
  IconHotStreak
};
