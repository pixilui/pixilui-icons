/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-notify{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-notify *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=new],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-notify .b{animation:pxi-notify-ring .75s ease-in-out}:is([data-state=new],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-notify .k{animation:pxi-notify-clap .75s ease-in-out .04s}@keyframes pxi-notify-ring{14%{transform:rotate(18deg)}30%{transform:rotate(-14deg)}46%{transform:rotate(10deg)}62%{transform:rotate(-6deg)}78%{transform:rotate(2deg)}}@keyframes pxi-notify-clap{14%{transform:translateX(-2.6px)}30%{transform:translateX(2.4px)}46%{transform:translateX(-1.6px)}62%{transform:translateX(1px)}78%{transform:translateX(-.4px)}}}.pxi-notify .b{transform-box:view-box;transform-origin:12px 2.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNotify = forwardRef(function IconNotify2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-notify", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-notify ${className}` : "pxi pxi-notify",
        children: [
          /* @__PURE__ */ jsx("path", { className: "k", d: "M9 20.25A3.25 2.2 0 0 0 15 20.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.25 9.5A6.75 6.75 0 0 1 18.75 9.5V12C18.75 13.1 19.1 13.9 19.7 14.8L20.3 15.7A1.35 1.35 0 0 1 19.2 17.8H4.8A1.35 1.35 0 0 1 3.7 15.7L4.3 14.8C4.9 13.9 5.25 13.1 5.25 12Z" })
        ]
      }
    )
  ] });
});
export {
  IconNotify
};
