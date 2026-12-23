/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-satellite{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-satellite *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-satellite .d{animation:pxi-satellite-d .95s}@keyframes pxi-satellite-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-satellite .a{animation:pxi-satellite-a .95s}@keyframes pxi-satellite-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translate(1px,-1px);opacity:0}13%,52%{transform:translate(-2px,2px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}76%{transform:translate(.5px,-.5px) scale(1.08)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-satellite .b{animation:pxi-satellite-b .95s}@keyframes pxi-satellite-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translate(1px,-1px);opacity:0}13%,62%{transform:translate(-2px,2px) scale(.65);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{opacity:1}86%{transform:translate(.5px,-.5px) scale(1.05)}}}.pxi-satellite .d{transform-box:view-box;transform-origin:8px 16.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSatellite = forwardRef(function IconSatellite2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-satellite", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-satellite ${className}` : "pxi pxi-satellite",
        children: [
          /* @__PURE__ */ jsx("g", { className: "d", children: /* @__PURE__ */ jsx("path", { d: "M4.25 9.75A10.4 10.4 0 0 0 14.25 19.75A1 1 0 0 0 14.9 18.1L5.9 9.1A1 1 0 0 0 4.25 9.75ZM10.5 13.5L13.25 10.75" }) }),
          /* @__PURE__ */ jsx("path", { d: "M6.75 17.5L5 21.25H11.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M14.25 6.5A3.25 3.25 0 0 1 17.5 9.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.25 2.75A7 7 0 0 1 21.25 9.75" })
        ]
      }
    )
  ] });
});
export {
  IconSatellite
};
