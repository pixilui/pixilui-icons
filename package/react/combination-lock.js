/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-combination-lock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-combination-lock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-combination-lock .n{animation:pxi-combination-lock-n .48s calc(var(--i)*110ms)}@keyframes pxi-combination-lock-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateY(2.6px) scale(1,.2);opacity:0}31%{transform:translateY(-3px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}72%{transform:translateY(.6px) scale(1,1.1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-combination-lock .s{animation:pxi-combination-lock-s 1.1s}@keyframes pxi-combination-lock-s{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-2.6px)}80%{transform:translateY(-2.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}90%{transform:translateY(.5px)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-combination-lock .b{animation:pxi-combination-lock-b 1.1s}@keyframes pxi-combination-lock-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(.7px) scale(1.02,.95)}84%{transform:none}}}.pxi-combination-lock .b{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCombinationLock = forwardRef(function IconCombinationLock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-combination-lock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-combination-lock ${className}` : "pxi pxi-combination-lock",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M7.5 10.25V7.25A4.5 4.5 0 0 1 16.5 7.25V10.25" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 13.5A3.25 3.25 0 0 1 6.25 10.25L17.75 10.25A3.25 3.25 0 0 1 21 13.5L21 17.75A3.25 3.25 0 0 1 17.75 21L6.25 21A3.25 3.25 0 0 1 3 17.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9 10.25V21M15 10.25V21" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M6 14.4L6 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M12 14.4L12 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "2" }, d: "M18 14.4L18 16.9" })
        ]
      }
    )
  ] });
});
export {
  IconCombinationLock
};
