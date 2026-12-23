/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-calendar-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-calendar-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-remove .u{animation:pxi-calendar-remove-u .85s}@keyframes pxi-calendar-remove-u{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}23%{opacity:1}36%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-remove .v{animation:pxi-calendar-remove-v .85s}@keyframes pxi-calendar-remove-v{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}41%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-remove .c{animation:pxi-calendar-remove-c .85s}@keyframes pxi-calendar-remove-c{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:rotate(2.5deg)}52%{transform:rotate(1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(-3.5deg)}74%{transform:rotate(1.4deg)}88%{transform:none}}}.pxi-calendar-remove [pathLength]{stroke-dasharray:1}.pxi-calendar-remove .c{transform-box:view-box;transform-origin:12px 2.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCalendarRemove = forwardRef(function IconCalendarRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-calendar-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-calendar-remove ${className}` : "pxi pxi-calendar-remove",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 9.25A5 5 0 0 1 8 4.25L16 4.25A5 5 0 0 1 21 9.25L21 16.5A5 5 0 0 1 16 21.5L8 21.5A5 5 0 0 1 3 16.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M3 10H21" }),
            /* @__PURE__ */ jsx("path", { d: "M7.75 2.25L7.75 6M16.25 2.25L16.25 6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "u", pathLength: "1", d: "M9.75 13.5L14.25 18" }),
          /* @__PURE__ */ jsx("path", { className: "v", pathLength: "1", d: "M14.25 13.5L9.75 18" })
        ]
      }
    )
  ] });
});
export {
  IconCalendarRemove
};
