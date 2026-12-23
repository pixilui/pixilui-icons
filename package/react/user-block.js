/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-block{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-block *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-block .k{animation:pxi-user-block-k .95s}@keyframes pxi-user-block-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-3px) rotate(-60deg) scale(1.25);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(.6px) rotate(0deg) scale(1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.06)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-block .h{animation:pxi-user-block-h .95s}@keyframes pxi-user-block-h{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translate(-2.6px,.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(.5px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-block .b{animation:pxi-user-block-b .95s}@keyframes pxi-user-block-b{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateX(-1.6px) scale(.96,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(.3px)}88%{transform:none}}}.pxi-user-block [pathLength]{stroke-dasharray:1}.pxi-user-block .b{transform-box:view-box;transform-origin:10.75px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserBlock = forwardRef(function IconUserBlock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-block", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-block ${className}` : "pxi pxi-user-block",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.5 17.6a4.1 4.1 0 1 1 8.2 0a4.1 4.1 0 1 1 -8.2 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M14.75 14.75L20.45 20.45" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconUserBlock
};
