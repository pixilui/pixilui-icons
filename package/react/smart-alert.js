/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-smart-alert{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-smart-alert *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-alert .b{animation:pxi-smart-alert-b 1.05s}@keyframes pxi-smart-alert-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-alert .c{animation:pxi-smart-alert-c 1.05s}@keyframes pxi-smart-alert-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-alert .s{animation:pxi-smart-alert-s 1.05s}@keyframes pxi-smart-alert-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-30deg) scale(.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(40deg) scale(1.16);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(60deg) scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(98deg) scale(1.14)}90%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-smart-alert .b{transform-box:view-box;transform-origin:11.3px 3px}.pxi-smart-alert .s{transform-box:view-box;transform-origin:18px 6.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSmartAlert = forwardRef(function IconSmartAlert2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-smart-alert", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-smart-alert ${className}` : "pxi pxi-smart-alert",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.5 3A6.6 6.6 0 0 0 4.75 9.5V12C4.75 13.1 4.4 13.9 3.8 14.8L3.2 15.7A1.35 1.35 0 0 0 4.3 17.8H18.2A1.35 1.35 0 0 0 19.3 15.7L18.7 14.8C18.3 14.2 18 13.6 17.9 13" }),
            /* @__PURE__ */ jsx("path", { className: "c", d: "M8.4 20.4A3.1 2 0 0 0 14.1 20.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18 2.7Q18.76 5.74 21.8 6.5Q18.76 7.26 18 10.3Q17.24 7.26 14.2 6.5Q17.24 5.74 18 2.7Z" })
        ]
      }
    )
  ] });
});
export {
  IconSmartAlert
};
