/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-airtable{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-airtable *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-airtable .t{animation:pxi-brand-airtable-t 1s}@keyframes pxi-brand-airtable-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2px)}40%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-airtable .r{animation:pxi-brand-airtable-r 1s}@keyframes pxi-brand-airtable-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translate(1.1px,.7px)}40%{transform:translate(1.1px,.7px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(-.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-airtable .l{animation:pxi-brand-airtable-l 1s}@keyframes pxi-brand-airtable-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translate(-1.1px,.7px)}40%{transform:translate(-1.1px,.7px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}}.pxi-brand-airtable path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-airtable path{fill:var(--c)}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandAirtable = forwardRef(function IconBrandAirtable2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-airtable", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-airtable ${className}` : "pxi pxi-brand-airtable",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--c": "#FCB400" }, d: "M11.99 3.64C11.63 3.64 11.27 3.71 10.93 3.85L3.48 6.93C3.06 7.1 3.07 7.69 3.49 7.86L10.98 10.83A2.73 2.73 0 0 0 13.02 10.83L20.51 7.86C20.93 7.7 20.93 7.1 20.52 6.93L13.05 3.85A2.75 2.75 0 0 0 11.99 3.64" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--c": "#F82B60" }, d: "M21.5 8.71A.5 .5 0 0 0 21.31 8.75L12.97 11.98A.51 .51 0 0 0 12.65 12.45V19.86A.5 .5 0 0 0 13.34 20.32L21.68 17.08A.48 .48 0 0 0 22 16.62V9.21A.5 .5 0 0 0 21.5 8.71Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--c": "#18BFFF" }, d: "M2.56 8.75A.53 .53 0 0 0 2.16 8.9C2.07 9 2 9.11 2 9.24V16.2C2 16.57 2.43 16.82 2.76 16.65L7.98 14.15L8.24 14.03L10.71 12.83C11.1 12.65 11.07 12.07 10.66 11.92L2.74 8.78A.5 .5 0 0 0 2.56 8.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandAirtable
};
