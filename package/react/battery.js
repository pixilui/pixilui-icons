/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-battery{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-battery *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery .w{animation:pxi-battery-w .9s}@keyframes pxi-battery-w{0%,12%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{stroke-dashoffset:1;opacity:1}22.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}29%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery .x{animation:pxi-battery-x .9s}@keyframes pxi-battery-x{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:1;opacity:1}18.1%,41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}59%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery .y{animation:pxi-battery-y .9s}@keyframes pxi-battery-y{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:1;opacity:1}14.1%,54%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery .z{animation:pxi-battery-z .9s}@keyframes pxi-battery-z{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:1;opacity:1}10.1%,67%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{opacity:1}85%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-battery .b{animation:pxi-battery-b .9s}@keyframes pxi-battery-b{0%,72%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.04)}98%{transform:none}}}.pxi-battery [pathLength]{stroke-dasharray:1}.pxi-battery .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBattery = forwardRef(function IconBattery2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-battery", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-battery ${className}` : "pxi pxi-battery",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M1.75 10A3.5 3.5 0 0 1 5.25 6.5L15.75 6.5A3.5 3.5 0 0 1 19.25 10L19.25 14A3.5 3.5 0 0 1 15.75 17.5L5.25 17.5A3.5 3.5 0 0 1 1.75 14ZM22.25 10.75V13.25" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", d: "M5.75 14L5.75 10" }),
          /* @__PURE__ */ jsx("path", { className: "x", pathLength: "1", d: "M9 14L9 10" }),
          /* @__PURE__ */ jsx("path", { className: "y", pathLength: "1", d: "M12.25 14L12.25 10" }),
          /* @__PURE__ */ jsx("path", { className: "z", pathLength: "1", d: "M15.5 14L15.5 10" })
        ] })
      }
    )
  ] });
});
export {
  IconBattery
};
