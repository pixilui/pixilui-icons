/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-toolbox{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-toolbox *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toolbox .t{animation:pxi-toolbox-t 1s}@keyframes pxi-toolbox-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-.8px) rotate(15deg)}36%{transform:translateY(-.8px) rotate(15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.4px) rotate(-1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toolbox .l{animation:pxi-toolbox-l 1s}@keyframes pxi-toolbox-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1.8px)}48%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toolbox .b{animation:pxi-toolbox-b 1s}@keyframes pxi-toolbox-b{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.04,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(.99,1.03)}86%{transform:none}}}.pxi-toolbox .t{transform-box:view-box;transform-origin:21.5px 12.75px}.pxi-toolbox .b{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconToolbox = forwardRef(function IconToolbox2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-toolbox", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-toolbox ${className}` : "pxi pxi-toolbox",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.75 7.25V5.75A2.5 2.5 0 0 1 10.25 3.25H13.75A2.5 2.5 0 0 1 16.25 5.75V7.25" }),
            /* @__PURE__ */ jsx("path", { d: "M2.5 12.75V10.25A3 3 0 0 1 5.5 7.25H18.5A3 3 0 0 1 21.5 10.25V12.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M8 11.25V15M16 11.25V15" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3.5 12.75V17.75A3 3 0 0 0 6.5 20.75H17.5A3 3 0 0 0 20.5 17.75V12.75" })
        ]
      }
    )
  ] });
});
export {
  IconToolbox
};
