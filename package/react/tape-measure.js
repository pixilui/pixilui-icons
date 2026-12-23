/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tape-measure{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tape-measure *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tape-measure .t{animation:pxi-tape-measure-t 1s}@keyframes pxi-tape-measure-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.05,1)}28%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.05,1)}60%{transform:scale(1);animation-timing-function:cubic-bezier(.55,0,1,.45)}70%{transform:scale(.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tape-measure .c{animation:pxi-tape-measure-c 1s}@keyframes pxi-tape-measure-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-180deg) scale(.7)}28%{transform:rotate(-180deg) scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(40deg) scale(1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tape-measure .b{animation:pxi-tape-measure-b 1s}@keyframes pxi-tape-measure-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(2px) rotate(5deg)}26%{transform:translateX(2px) rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(-.8px) rotate(-4deg)}66%{transform:rotate(1deg)}82%{transform:none}}}.pxi-tape-measure .t{transform-box:view-box;transform-origin:13px 17.25px}.pxi-tape-measure .b{transform-box:view-box;transform-origin:7.65px 19.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTapeMeasure = forwardRef(function IconTapeMeasure2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tape-measure", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tape-measure ${className}` : "pxi pxi-tape-measure",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13 19.5V9.25A5.35 5.35 0 0 0 2.3 9.25V16.5A3 3 0 0 0 5.3 19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M5.35 9.75a2.3 2.3 0 1 1 4.6 0a2.3 2.3 0 1 1 -4.6 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M13 13.75H21.75V19.5H13" }),
            /* @__PURE__ */ jsx("path", { d: "M17.4 13.75V16.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconTapeMeasure
};
