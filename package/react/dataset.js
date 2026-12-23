/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dataset{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dataset *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dataset .a{animation:pxi-dataset-a .95s}@keyframes pxi-dataset-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(8px) scale(1.25,1);opacity:0}23%,26%{transform:translateY(-6px) scale(.7,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}58%{transform:translateY(.6px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dataset .b{animation:pxi-dataset-b .95s}@keyframes pxi-dataset-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(3.5px) scale(1.25,1)}34%{transform:translateY(3.5px) scale(1.25,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.8px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dataset .c{animation:pxi-dataset-c .95s}@keyframes pxi-dataset-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.2px) scale(1.03,.9)}26%{transform:translateY(1.2px) scale(1.03,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-.8px)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dataset .l{animation:pxi-dataset-l .95s}@keyframes pxi-dataset-l{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{stroke-dashoffset:-1;opacity:1}22.1%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dataset .d{animation:pxi-dataset-d .95s}@keyframes pxi-dataset-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}32%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.7)}74%{transform:scale(1)}}}.pxi-dataset [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDataset = forwardRef(function IconDataset2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dataset", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dataset ${className}` : "pxi pxi-dataset",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 14.5A3.25 3.25 0 0 1 6.25 11.25L17.75 11.25A3.25 3.25 0 0 1 21 14.5L21 17.75A3.25 3.25 0 0 1 17.75 21L6.25 21A3.25 3.25 0 0 1 3 17.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5 7.75H19" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.25 4.25H16.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M6.7 16.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 16.1L7.01 16.1" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M10.25 16.1H17" })
        ]
      }
    )
  ] });
});
export {
  IconDataset
};
