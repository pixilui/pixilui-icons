/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-citation{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-citation *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-citation .a{animation:pxi-citation-a .9s}@keyframes pxi-citation-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-2.4px) rotate(-13deg)}34%{transform:translateX(-2.4px) rotate(-13deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(2.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateX(-.8px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-citation .b{animation:pxi-citation-b .9s}@keyframes pxi-citation-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(2.4px) rotate(13deg)}34%{transform:translateX(2.4px) rotate(13deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(-2.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateX(.8px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-citation .n{animation:pxi-citation-n .9s}@keyframes pxi-citation-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-3.4px) rotate(-8deg)}34%{transform:translateY(-3.4px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(0) scale(.8,1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.12,.96)}84%{transform:none}}}.pxi-citation .n{transform-box:view-box;transform-origin:12px 16.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCitation = forwardRef(function IconCitation2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-citation", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-citation ${className}` : "pxi pxi-citation",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.25 4L5.6 4A1.6 1.6 0 0 0 4 5.6L4 18.4A1.6 1.6 0 0 0 5.6 20L8.25 20" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.75 4L18.4 4A1.6 1.6 0 0 1 20 5.6L20 18.4A1.6 1.6 0 0 1 18.4 20L15.75 20" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M10.25 9.25L12.6 7.5V16.5" })
        ]
      }
    )
  ] });
});
export {
  IconCitation
};
