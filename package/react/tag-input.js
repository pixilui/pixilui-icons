/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tag-input{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tag-input *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tag-input .t{animation:pxi-tag-input-t 1.1s}@keyframes pxi-tag-input-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px) scale(.9);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(-6px) scale(.5);opacity:0}35%{transform:translateX(4px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translateX(-.8px) scale(1.08)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tag-input .c{animation:pxi-tag-input-c 1.1s}@keyframes pxi-tag-input-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-10px)}42%{transform:translateX(-10px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateX(.8px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tag-input .f{animation:pxi-tag-input-f 1.1s}@keyframes pxi-tag-input-f{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.02,1.05)}74%{transform:none}}}.pxi-tag-input .t{transform-box:view-box;transform-origin:9.1px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTagInput = forwardRef(function IconTagInput2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tag-input", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tag-input ${className}` : "pxi pxi-tag-input",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 10A4.25 4.25 0 0 1 6.5 5.75L17.5 5.75A4.25 4.25 0 0 1 21.75 10L21.75 14A4.25 4.25 0 0 1 17.5 18.25L6.5 18.25A4.25 4.25 0 0 1 2.25 14Z" }),
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.25 11.5A2.6 2.6 0 0 1 7.85 8.9L10.4 8.9A2.6 2.6 0 0 1 13 11.5L13 12.5A2.6 2.6 0 0 1 10.4 15.1L7.85 15.1A2.6 2.6 0 0 1 5.25 12.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "w", d: "M8 12H10.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M16.75 9.5V14.5" })
        ]
      }
    )
  ] });
});
export {
  IconTagInput
};
