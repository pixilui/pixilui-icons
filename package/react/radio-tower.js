/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-radio-tower{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-radio-tower *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio-tower .c{animation:pxi-radio-tower-c 1s}@keyframes pxi-radio-tower-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1.5)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio-tower .w{animation:pxi-radio-tower-w 1s}@keyframes pxi-radio-tower-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(.98,1.03)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio-tower .a{animation:pxi-radio-tower-a 1s}@keyframes pxi-radio-tower-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(-3px) scale(1.2);opacity:0}17%,22%{transform:translateX(5px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}54%{transform:translateX(-1px) scale(1.1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio-tower .b{animation:pxi-radio-tower-b 1s}@keyframes pxi-radio-tower-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(3px) scale(1.2);opacity:0}17%,22%{transform:translateX(-5px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}54%{transform:translateX(1px) scale(1.1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio-tower .u{animation:pxi-radio-tower-u 1s}@keyframes pxi-radio-tower-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(-3px) scale(1.1);opacity:0}17%,36%{transform:translateX(7px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}68%{transform:translateX(-1px) scale(1.08)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio-tower .v{animation:pxi-radio-tower-v 1s}@keyframes pxi-radio-tower-v{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(3px) scale(1.1);opacity:0}17%,36%{transform:translateX(-7px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}68%{transform:translateX(1px) scale(1.08)}88%{transform:none}}}.pxi-radio-tower .w{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRadioTower = forwardRef(function IconRadioTower2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-radio-tower", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-radio-tower ${className}` : "pxi pxi-radio-tower",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M12 10.75L7.5 21.5M12 10.75L16.5 21.5M9.2 17.25H14.8" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M10 8.5a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8 4.75A5.5 5.5 0 0 0 8 12.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16 4.75A5.5 5.5 0 0 1 16 12.25" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M5 2.5A9.5 9.5 0 0 0 5 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M19 2.5A9.5 9.5 0 0 1 19 14.5" })
        ]
      }
    )
  ] });
});
export {
  IconRadioTower
};
