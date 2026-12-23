/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-image-variations{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-image-variations *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-variations .a{animation:pxi-image-variations-a 1.05s}@keyframes pxi-image-variations-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(7px) scale(.6,1);opacity:0}38%{transform:translateY(9px) scale(.6,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateY(-.5px) scale(1.08,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-variations .b{animation:pxi-image-variations-b 1.05s}@keyframes pxi-image-variations-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(4px) scale(.8,1);opacity:0}28%{transform:translateY(5px) scale(.8,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}56%{transform:translateY(-.7px) scale(1.05,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-variations .c{animation:pxi-image-variations-c 1.05s}@keyframes pxi-image-variations-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-2.4px) scale(1.03)}28%{transform:translateY(-2.4px) scale(1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(.6px) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-variations .s{animation:pxi-image-variations-s 1.05s}@keyframes pxi-image-variations-s{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:rotate(-30deg) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(98deg) scale(1.19);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-image-variations .s{transform-box:view-box;transform-origin:12px 15.25px}.pxi-image-variations .c{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconImageVariations = forwardRef(function IconImageVariations2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-image-variations", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-image-variations ${className}` : "pxi pxi-image-variations",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.5 2.5H15.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.75 5.75H18.25" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 13A4 4 0 0 1 6.75 9L17.25 9A4 4 0 0 1 21.25 13L21.25 17.5A4 4 0 0 1 17.25 21.5L6.75 21.5A4 4 0 0 1 2.75 17.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M12 11.55Q12.74 14.51 15.7 15.25Q12.74 15.99 12 18.95Q11.26 15.99 8.3 15.25Q11.26 14.51 12 11.55Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconImageVariations
};
