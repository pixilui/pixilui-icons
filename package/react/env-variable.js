/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-env-variable{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-env-variable *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-env-variable .e{animation:pxi-env-variable-e 1.05s}@keyframes pxi-env-variable-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.14,1.1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-env-variable .k{animation:pxi-env-variable-k 1.05s}@keyframes pxi-env-variable-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.2,1)}22%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.15,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-env-variable .a{animation:pxi-env-variable-a 1.05s}@keyframes pxi-env-variable-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(3px);opacity:0}40%{transform:translateY(-4px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{opacity:1}56%{transform:translateY(.6px) scale(1.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-env-variable .b{animation:pxi-env-variable-b 1.05s}@keyframes pxi-env-variable-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(3px);opacity:0}52%{transform:translateY(-4px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{opacity:1}68%{transform:translateY(.6px) scale(1.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-env-variable .f{animation:pxi-env-variable-f 1.05s}@keyframes pxi-env-variable-f{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}}.pxi-env-variable .k{transform-box:view-box;transform-origin:5.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEnvVariable = forwardRef(function IconEnvVariable2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-env-variable", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-env-variable ${className}` : "pxi pxi-env-variable",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M1.75 10A4 4 0 0 1 5.75 6L18.25 6A4 4 0 0 1 22.25 10L22.25 14A4 4 0 0 1 18.25 18L5.75 18A4 4 0 0 1 1.75 14Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M5.25 12H8" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M10.4 10.5H12.9M10.4 13.5H12.9" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.45 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.75 12L15.76 12" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.45 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.75 12L18.76 12" })
        ]
      }
    )
  ] });
});
export {
  IconEnvVariable
};
