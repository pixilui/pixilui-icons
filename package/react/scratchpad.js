/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-scratchpad{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scratchpad *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scratchpad .s{animation:pxi-scratchpad-s 1.2s}@keyframes pxi-scratchpad-s{0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}13%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scratchpad .l{animation:pxi-scratchpad-l 1.2s}@keyframes pxi-scratchpad-l{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}15%,64%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}65%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scratchpad .p{animation:pxi-scratchpad-p 1.2s}@keyframes pxi-scratchpad-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-2.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-1deg)}88%{transform:none}}}.pxi-scratchpad [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconScratchpad = forwardRef(function IconScratchpad2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-scratchpad", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-scratchpad ${className}` : "pxi pxi-scratchpad",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.75 8.25A4 4 0 0 1 7.75 4.25L16.25 4.25A4 4 0 0 1 20.25 8.25L20.25 17.5A4 4 0 0 1 16.25 21.5L7.75 21.5A4 4 0 0 1 3.75 17.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M8.25 2.5V6.25M12 2.5V6.25M15.75 2.5V6.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M7.75 13.25C9 9.75 10.6 9.75 10 12.75C9.4 15.75 11.3 15.5 12.3 13C13.2 10.7 14.3 11.3 13.8 13.25C13.4 15 14.6 15.4 16.25 13.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M7.75 18H12" })
        ]
      }
    )
  ] });
});
export {
  IconScratchpad
};
