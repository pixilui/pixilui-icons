/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-red-team{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-red-team *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-red-team .x{animation:pxi-red-team-x 1.1s}@keyframes pxi-red-team-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translate(2px,-1.6px) scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translate(-1.8px,1.4px) scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(45deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(92deg) scale(1.03)}88%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-red-team .s{animation:pxi-red-team-s 1.1s}@keyframes pxi-red-team-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translate(1.6px,1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translate(-1.6px,-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.18)}92%{transform:none}}}.pxi-red-team .x{transform-box:view-box;transform-origin:12px 12px}.pxi-red-team .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRedTeam = forwardRef(function IconRedTeam2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-red-team", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-red-team ${className}` : "pxi pxi-red-team",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "x", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.5 12a7.5 7.5 0 1 1 15 0a7.5 7.5 0 1 1 -15 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 1.75V6.75M12 17.25V22.25M1.75 12H6.75M17.25 12H22.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 9.1Q12.58 11.42 14.9 12Q12.58 12.58 12 14.9Q11.42 12.58 9.1 12Q11.42 11.42 12 9.1Z" })
        ]
      }
    )
  ] });
});
export {
  IconRedTeam
};
