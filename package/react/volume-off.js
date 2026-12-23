/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-volume-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-volume-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-off .u{animation:pxi-volume-off-u .8s}@keyframes pxi-volume-off-u{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{opacity:1}40%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-off .v{animation:pxi-volume-off-v .8s}@keyframes pxi-volume-off-v{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-off .s{animation:pxi-volume-off-s .8s}@keyframes pxi-volume-off-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.05)}36%{transform:scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(.92,.94)}82%{transform:scale(1.01)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-off .x{animation:pxi-volume-off-x .8s}@keyframes pxi-volume-off-x{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.18)}82%{transform:scale(.98)}}}.pxi-volume-off [pathLength]{stroke-dasharray:1}.pxi-volume-off .s{transform-box:view-box;transform-origin:2.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVolumeOff = forwardRef(function IconVolumeOff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-volume-off", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-volume-off ${className}` : "pxi pxi-volume-off",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M2.25 10.4A1.9 1.9 0 0 1 4.15 8.5L5.83 8.5A1.2 1.2 0 0 0 6.58 8.24L11.07 4.68A1.5 1.5 0 0 1 13.5 5.85L13.5 18.15A1.5 1.5 0 0 1 11.07 19.32L6.58 15.76A1.2 1.2 0 0 0 5.83 15.5L4.15 15.5A1.9 1.9 0 0 1 2.25 13.6Z" }),
          /* @__PURE__ */ jsxs("g", { className: "x", children: [
            /* @__PURE__ */ jsx("path", { className: "u", pathLength: "1", d: "M17.25 9.5L22.25 14.5" }),
            /* @__PURE__ */ jsx("path", { className: "v", pathLength: "1", d: "M22.25 9.5L17.25 14.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconVolumeOff
};
