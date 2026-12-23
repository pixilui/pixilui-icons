/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sad{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sad *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sad .f{animation:pxi-sad-f .95s}@keyframes pxi-sad-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(.7px) rotate(3deg)}66%{transform:translateY(.7px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sad .e{animation:pxi-sad-e .95s}@keyframes pxi-sad-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(.8px) scale(1,.7)}66%{transform:translateY(.8px) scale(1,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sad .m{animation:pxi-sad-m .95s}@keyframes pxi-sad-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(.5px) scale(.86,1.2)}66%{transform:translateY(.5px) scale(.86,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sad .t{animation:pxi-sad-t .95s}@keyframes pxi-sad-t{0%,24%{transform:scale(0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}44%{transform:scale(1.1);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(3.4px) scale(1);opacity:1}82%,100%{transform:translateY(4.6px);opacity:0}}}.pxi-sad .f{transform-box:view-box;transform-origin:12px 21.25px}.pxi-sad .m{transform-box:view-box;transform-origin:12px 14.5px}.pxi-sad .t{opacity:0}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSad = forwardRef(function IconSad2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sad", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sad ${className}` : "pxi pxi-sad",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("g", { className: "e", children: /* @__PURE__ */ jsx("path", { d: "M8.75 8.75V10M15.25 8.75V10" }) }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M8 16.75A4.75 4.75 0 0 1 16 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M15.25 12V12.9" })
        ] })
      }
    )
  ] });
});
export {
  IconSad
};
