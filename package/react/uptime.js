/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-uptime{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-uptime *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-uptime .l{animation:pxi-uptime-l .95s}@keyframes pxi-uptime-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:linear}23%{opacity:1}64%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-uptime .f{animation:pxi-uptime-f .95s}@keyframes pxi-uptime-f{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-1.6px) scale(1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}.pxi-uptime [pathLength]{stroke-dasharray:1}.pxi-uptime .f{transform-box:view-box;transform-origin:12px 17px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUptime = forwardRef(function IconUptime2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-uptime", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-uptime ${className}` : "pxi pxi-uptime",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 7.75A4.25 4.25 0 0 1 6.5 3.5L17.5 3.5A4.25 4.25 0 0 1 21.75 7.75L21.75 13.25A4.25 4.25 0 0 1 17.5 17.5L6.5 17.5A4.25 4.25 0 0 1 2.25 13.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M5.5 10.75L8.45 10.75A0.5 0.5 0 0 0 8.89 10.49L10.22 8A0.5 0.5 0 0 1 11.13 8.06L12.9 13.02A0.5 0.5 0 0 0 13.8 13.11L15.1 10.99A0.5 0.5 0 0 1 15.53 10.75L18.5 10.75" }),
          /* @__PURE__ */ jsx("path", { d: "M8.5 21H15.5" })
        ]
      }
    )
  ] });
});
export {
  IconUptime
};
