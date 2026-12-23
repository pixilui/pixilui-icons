/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fog{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fog *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fog .c{animation:pxi-fog-c 1.15s}@keyframes pxi-fog-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fog .a{animation:pxi-fog-a 1.15s}@keyframes pxi-fog-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(-2px) scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fog .b{animation:pxi-fog-b 1.15s}@keyframes pxi-fog-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-3px) scale(1.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fog .d{animation:pxi-fog-d 1.15s}@keyframes pxi-fog-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(1.6px) scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFog = forwardRef(function IconFog2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fog", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fog ${className}` : "pxi pxi-fog",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7 13.25A4.4 4.4 0 0 1 6.6 4.5A5.6 5.6 0 0 1 17.4 5.6A3.9 3.9 0 0 1 17 13.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.5 17H15" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.5 17H20.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6 20.75H8" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.5 20.75H20.5" })
        ]
      }
    )
  ] });
});
export {
  IconFog
};
