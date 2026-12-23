/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-health-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-health-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-health-check .h{animation:pxi-health-check-h 1.05s}@keyframes pxi-health-check-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.18);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-health-check .s{animation:pxi-health-check-s 1.05s}@keyframes pxi-health-check-s{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-.7px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-health-check .t{animation:pxi-health-check-t 1.05s}@keyframes pxi-health-check-t{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(-.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-.7px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-health-check .d{animation:pxi-health-check-d 1.05s}@keyframes pxi-health-check-d{0%{opacity:1;animation-timing-function:steps(1)}28%{opacity:0;animation-timing-function:steps(1)}42%{opacity:1;animation-timing-function:steps(1)}58%{opacity:0;animation-timing-function:steps(1)}70%{opacity:1}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHealthCheck = forwardRef(function IconHealthCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-health-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-health-check ${className}` : "pxi pxi-health-check",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M2.5 6A3 3 0 0 1 5.5 3L18.5 3A3 3 0 0 1 21.5 6L21.5 7.5A3 3 0 0 1 18.5 10.5L5.5 10.5A3 3 0 0 1 2.5 7.5ZM6.2 6.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.5 6.75L6.51 6.75M10 6.75H12.5" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M9.75 21H5.5A3 3 0 0 1 2.5 18V16.5A3 3 0 0 1 5.5 13.5H9.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M6.2 17.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.5 17.25L6.51 17.25" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M17 21.38C16.3 21.38 12.6 18.92 12.6 16.46C12.6 14.96 13.66 13.99 14.8 13.99C15.77 13.99 16.56 14.52 17 15.4C17.44 14.52 18.23 13.99 19.2 13.99C20.34 13.99 21.4 14.96 21.4 16.46C21.4 18.92 17.7 21.38 17 21.38Z" })
        ]
      }
    )
  ] });
});
export {
  IconHealthCheck
};
