/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shuffle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shuffle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shuffle .a{animation:pxi-shuffle-a .85s}@keyframes pxi-shuffle-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shuffle .b{animation:pxi-shuffle-b .85s}@keyframes pxi-shuffle-b{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}27%{opacity:1}40%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shuffle .c{animation:pxi-shuffle-c .85s}@keyframes pxi-shuffle-c{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shuffle .v{animation:pxi-shuffle-v .85s}@keyframes pxi-shuffle-v{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(2.5px);opacity:0}15%,32%{transform:translate(-4px,-3px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{opacity:1}50%{transform:translateX(1.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shuffle .u{animation:pxi-shuffle-u .85s}@keyframes pxi-shuffle-u{0%,6%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(2.5px);opacity:0}21%,48%{transform:translate(-4px,3px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{opacity:1}66%{transform:translateX(1.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateX(-.3px)}}}.pxi-shuffle [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShuffle = forwardRef(function IconShuffle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shuffle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shuffle ${className}` : "pxi pxi-shuffle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M2.75 6.25H5.5A5 5 0 0 1 9.6 8.4L14.4 15.6A5 5 0 0 0 18.5 17.75H20.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M2.75 17.75H5.5A5 5 0 0 0 9.6 15.6L10.4 14.4" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M13.6 9.6L14.4 8.4A5 5 0 0 1 18.5 6.25H20.75" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M18.25 3.25L20.68 5.68A0.8 0.8 0 0 1 20.68 6.82L18.25 9.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M18.25 14.75L20.68 17.18A0.8 0.8 0 0 1 20.68 18.32L18.25 20.75" })
        ]
      }
    )
  ] });
});
export {
  IconShuffle
};
