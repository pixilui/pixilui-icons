/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-team{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-team *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-team .l{animation:pxi-team-l .85s}@keyframes pxi-team-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(2.3px,1px) rotate(8deg)}40%{transform:translate(2.3px,1px) rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-.8px) rotate(-2deg)}80%{transform:translateX(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-team .r{animation:pxi-team-r .85s}@keyframes pxi-team-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-2.3px,1px) rotate(-8deg)}40%{transform:translate(-2.3px,1px) rotate(-8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.8px) rotate(2deg)}80%{transform:translateX(-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-team .c{animation:pxi-team-c .85s}@keyframes pxi-team-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(1.2px) scale(1.02,.93)}40%{transform:translateY(1.2px) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-team .c{transform-box:view-box;transform-origin:12px 19.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTeam = forwardRef(function IconTeam2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-team", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-team ${className}` : "pxi pxi-team",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.75 4.75A2.75 2.75 0 0 0 5.4 10.2M4.4 13.4C2.8 14 1.75 15.4 1.75 17.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M18.25 4.75A2.75 2.75 0 0 1 18.6 10.2M19.6 13.4C21.2 14 22.25 15.4 22.25 17.25" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { className: "h", d: "M8.5 8.25a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M6.25 19.5C6.25 16.4 8.6 14.5 12 14.5C15.4 14.5 17.75 16.4 17.75 19.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconTeam
};
