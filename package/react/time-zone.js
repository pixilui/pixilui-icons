/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-time-zone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-time-zone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-zone .g{animation:pxi-time-zone-g .95s}@keyframes pxi-time-zone-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-zone .m{animation:pxi-time-zone-m .95s}@keyframes pxi-time-zone-m{0%,10%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(374deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:rotate(357deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-zone .h{animation:pxi-time-zone-h .95s}@keyframes pxi-time-zone-h{0%,10%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(48deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-zone .c{animation:pxi-time-zone-c .95s}@keyframes pxi-time-zone-c{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.08)}92%{transform:none}}}.pxi-time-zone .g{transform-box:view-box;transform-origin:12px 12px}.pxi-time-zone .m{transform-box:view-box;transform-origin:17.25px 17.25px}.pxi-time-zone .h{transform-box:view-box;transform-origin:17.25px 17.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTimeZone = forwardRef(function IconTimeZone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-time-zone", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-time-zone ${className}` : "pxi pxi-time-zone",
        children: [
          /* @__PURE__ */ jsx("g", { className: "g", children: /* @__PURE__ */ jsx("path", { d: "M11 21.2A9.25 9.25 0 1 1 21.2 11M2.75 12H11.5M11.25 2.8C8.9 5.4 7.8 8.6 7.8 12C7.8 15.4 8.9 18.6 11.2 21.2M12.75 2.8C14.4 4.7 15.4 6.8 15.9 9.1" }) }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.75 17.25a4.5 4.5 0 1 1 9 0a4.5 4.5 0 1 1 -9 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M17.25 15V17.25" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M17.25 17.25L18.9 18.3" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconTimeZone
};
