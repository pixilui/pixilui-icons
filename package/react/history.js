/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-history{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-history *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-history .a{animation:pxi-history-a 1.05s}@keyframes pxi-history-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-385deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(-355deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-history .m{animation:pxi-history-m 1.05s}@keyframes pxi-history-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-744deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(-716deg)}100%{transform:rotate(-720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-history .h{animation:pxi-history-h 1.05s}@keyframes pxi-history-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-66deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(4deg)}100%{transform:rotate(0deg)}}}.pxi-history .a{transform-box:view-box;transform-origin:12px 12px}.pxi-history .m{transform-box:view-box;transform-origin:12px 12px}.pxi-history .h{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHistory = forwardRef(function IconHistory2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-history", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-history ${className}` : "pxi pxi-history",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.3 7A9.25 9.25 0 1 1 2.75 12" }),
            /* @__PURE__ */ jsx("path", { d: "M3.25 2.75L3.79 6.63A0.8 0.8 0 0 0 4.67 7.31L8.4 6.9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M12 7V12" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 12L15.25 14" })
        ]
      }
    )
  ] });
});
export {
  IconHistory
};
