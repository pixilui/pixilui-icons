/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bento-grid{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bento-grid *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bento-grid .a{animation:pxi-bento-grid-a 1.2s}@keyframes pxi-bento-grid-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateX(7.75px)}48%{transform:translateX(7.75px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-.4px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bento-grid .b{animation:pxi-bento-grid-b 1.2s}@keyframes pxi-bento-grid-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(3px);opacity:0}15%{transform:translateX(-19px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateX(-14.5px);opacity:1}48%{transform:translateX(-14.5px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateX(-19px);opacity:0}61%{transform:translateX(4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(-.3px);opacity:1}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bento-grid .c{animation:pxi-bento-grid-c 1.2s}@keyframes pxi-bento-grid-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-3px);opacity:0}15%{transform:translateX(19px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateX(14.5px);opacity:1}48%{transform:translateX(14.5px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateX(19px);opacity:0}61%{transform:translateX(-4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(.3px);opacity:1}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bento-grid .d{animation:pxi-bento-grid-d 1.2s}@keyframes pxi-bento-grid-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateX(-7.75px)}48%{transform:translateX(-7.75px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(.4px)}94%{transform:none}}}.pxi-bento-grid .a{transform-box:view-box;transform-origin:2.25px 6.6px}.pxi-bento-grid .b{transform-box:view-box;transform-origin:21.75px 6.6px}.pxi-bento-grid .c{transform-box:view-box;transform-origin:2.25px 17.4px}.pxi-bento-grid .d{transform-box:view-box;transform-origin:21.75px 17.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBentoGrid = forwardRef(function IconBentoGrid2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bento-grid", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bento-grid ${className}` : "pxi pxi-bento-grid",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.25 5.25A2.75 2.75 0 0 1 5 2.5L11.25 2.5A2.75 2.75 0 0 1 14 5.25L14 8A2.75 2.75 0 0 1 11.25 10.75L5 10.75A2.75 2.75 0 0 1 2.25 8Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.75 4.6A2.1 2.1 0 0 1 18.85 2.5L19.65 2.5A2.1 2.1 0 0 1 21.75 4.6L21.75 8.65A2.1 2.1 0 0 1 19.65 10.75L18.85 10.75A2.1 2.1 0 0 1 16.75 8.65Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.25 15.35A2.1 2.1 0 0 1 4.35 13.25L5.15 13.25A2.1 2.1 0 0 1 7.25 15.35L7.25 19.4A2.1 2.1 0 0 1 5.15 21.5L4.35 21.5A2.1 2.1 0 0 1 2.25 19.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M10 16A2.75 2.75 0 0 1 12.75 13.25L19 13.25A2.75 2.75 0 0 1 21.75 16L21.75 18.75A2.75 2.75 0 0 1 19 21.5L12.75 21.5A2.75 2.75 0 0 1 10 18.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconBentoGrid
};
