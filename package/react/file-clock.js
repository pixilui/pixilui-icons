/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-clock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-clock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-clock .m{animation:pxi-file-clock-m 1.05s}@keyframes pxi-file-clock-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-748deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(-714deg)}95%{transform:rotate(-720deg)}100%{transform:rotate(-720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-clock .h{animation:pxi-file-clock-h 1.05s}@keyframes pxi-file-clock-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-66deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:rotate(4deg)}100%{transform:rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-clock .p{animation:pxi-file-clock-p 1.05s}@keyframes pxi-file-clock-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(2deg)}94%{transform:none}}}.pxi-file-clock .m{transform-box:view-box;transform-origin:17px 17px}.pxi-file-clock .h{transform-box:view-box;transform-origin:17px 17px}.pxi-file-clock .p{transform-box:view-box;transform-origin:10px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileClock = forwardRef(function IconFileClock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-clock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-clock ${className}` : "pxi pxi-file-clock",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M10.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25L4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 11.25M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { d: "M12.5 17a4.5 4.5 0 1 1 9 0a4.5 4.5 0 1 1 -9 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M17 14.75V17" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M17 17L18.5 18" })
        ]
      }
    )
  ] });
});
export {
  IconFileClock
};
