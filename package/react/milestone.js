/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-milestone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-milestone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-milestone .f{animation:pxi-milestone-f .95s}@keyframes pxi-milestone-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-4px) rotate(-9deg)}30%{transform:translateY(-4px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(1px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.3px) rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-milestone .w{animation:pxi-milestone-w .95s}@keyframes pxi-milestone-w{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:skewY(-8deg) scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:skewY(6deg) scale(1.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-milestone .d{animation:pxi-milestone-d .95s}@keyframes pxi-milestone-d{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.35,.75)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-milestone .r{animation:pxi-milestone-r .95s}@keyframes pxi-milestone-r{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-.5px)}86%{transform:none}}}.pxi-milestone .f{transform-box:view-box;transform-origin:12px 17.25px}.pxi-milestone .w{transform-box:view-box;transform-origin:12px 6.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMilestone = forwardRef(function IconMilestone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-milestone", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-milestone ${className}` : "pxi pxi-milestone",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2 19.5H7.5M16.5 19.5H22" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M9.75 19.5a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 17.25V2.75" }),
            /* @__PURE__ */ jsx("path", { className: "w", d: "M12 3.25H19.3A.7 .7 0 0 1 19.85 4.4L18 6.75L19.85 9.1A.7 .7 0 0 1 19.3 10.25H12" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconMilestone
};
