/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sticky-note{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sticky-note *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sticky-note .n{animation:pxi-sticky-note-n .95s}@keyframes pxi-sticky-note-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(1px,-3px) rotate(17deg)}36%{transform:translate(1px,-3px) rotate(17deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.8px) rotate(-4deg) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(1.5deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sticky-note .k{animation:pxi-sticky-note-k .95s}@keyframes pxi-sticky-note-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1.25)}38%{transform:scale(1.25);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.05)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sticky-note .l{animation:pxi-sticky-note-l .95s}@keyframes pxi-sticky-note-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,50%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}51%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-sticky-note [pathLength]{stroke-dasharray:1}.pxi-sticky-note .n{transform-box:view-box;transform-origin:3.5px 3px}.pxi-sticky-note .k{transform-box:view-box;transform-origin:20.25px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStickyNote = forwardRef(function IconStickyNote2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sticky-note", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-sticky-note ${className}` : "pxi pxi-sticky-note",
        children: /* @__PURE__ */ jsxs("g", { className: "n", children: [
          /* @__PURE__ */ jsx("path", { d: "M14 21L7.5 21A4 4 0 0 1 3.5 17L3.5 7A4 4 0 0 1 7.5 3L16.5 3A4 4 0 0 1 20.5 7L20.5 14.5M14 21L20.5 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M14 20.75V17A2.5 2.5 0 0 1 16.5 14.5H20.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M8 8.25H16" })
        ] })
      }
    )
  ] });
});
export {
  IconStickyNote
};
