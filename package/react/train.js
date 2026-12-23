/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-train{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-train *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-train .t{animation:pxi-train-t .9s}@keyframes pxi-train-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-1.2px) scale(.55)}32%{transform:translateY(-1.2px) scale(.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(.4px) scale(1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-train .h{animation:pxi-train-h .9s}@keyframes pxi-train-h{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.7)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-train .r{animation:pxi-train-r .9s}@keyframes pxi-train-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.55,.8)}32%{transform:scale(.55,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}.pxi-train .t{transform-box:view-box;transform-origin:12px 18px}.pxi-train .r{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTrain = forwardRef(function IconTrain2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-train", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-train ${className}` : "pxi pxi-train",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.75 6.75A4.25 4.25 0 0 1 9 2.5L15 2.5A4.25 4.25 0 0 1 19.25 6.75L19.25 13.75A4.25 4.25 0 0 1 15 18L9 18A4.25 4.25 0 0 1 4.75 13.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M4.75 10.75H19.25M12 2.5V10.75" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M8.2 14.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.5 14.4L8.51 14.4" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M15.2 14.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.5 14.4L15.51 14.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M8.25 18L6 21.75M15.75 18L18 21.75" })
        ]
      }
    )
  ] });
});
export {
  IconTrain
};
