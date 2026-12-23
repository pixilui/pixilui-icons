/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-announcement{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-announcement *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-announcement .h{animation:pxi-announcement-h .9s}@keyframes pxi-announcement-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-.8px) rotate(-10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(.8px) rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(-.3px) rotate(-4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateX(.5px) rotate(3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(-.6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-announcement .r{animation:pxi-announcement-r .9s}@keyframes pxi-announcement-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:0}15%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}29%{opacity:1}40%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{stroke-dashoffset:-1;opacity:1}49%,56%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}57%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}}.pxi-announcement [pathLength]{stroke-dasharray:1}.pxi-announcement .h{transform-box:view-box;transform-origin:5px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAnnouncement = forwardRef(function IconAnnouncement2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-announcement", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-announcement ${className}` : "pxi pxi-announcement",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.75 8.75H8.25L16.6 4.3A1.2 1.2 0 0 1 18.4 5.4V17.1A1.2 1.2 0 0 1 16.6 18.2L8.25 13.75H4.75A2.5 2.5 0 0 1 4.75 8.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7 13.9L8.2 19.4A1.75 1.75 0 0 0 11.7 18.7L11 15.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M20.9 7.7L22.3 6.6" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M21.1 11.25H22.9" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M20.9 14.8L22.3 15.9" })
        ]
      }
    )
  ] });
});
export {
  IconAnnouncement
};
