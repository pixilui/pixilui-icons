/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-automation{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-automation *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-automation .l{animation:pxi-automation-l .9s}@keyframes pxi-automation-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(192deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(178deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-automation .s{animation:pxi-automation-s .9s}@keyframes pxi-automation-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(14deg) scale(.75);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-100deg) scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(-88deg) scale(1.18)}100%{transform:rotate(-90deg)}}}.pxi-automation .l{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAutomation = forwardRef(function IconAutomation2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-automation", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-automation ${className}` : "pxi pxi-automation",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.54 8.92A9 9 0 0 1 20.16 8.2M20.5 3.4L20.5 7.1A1 1 0 0 1 19.5 8.1L15.8 8.1" }),
            /* @__PURE__ */ jsx("path", { d: "M20.46 15.08A9 9 0 0 1 3.84 15.8M3.5 20.6L3.5 16.9A1 1 0 0 1 4.5 15.9L8.2 15.9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 8.25Q12.9 11.1 15.75 12Q12.9 12.9 12 15.75Q11.1 12.9 8.25 12Q11.1 11.1 12 8.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconAutomation
};
