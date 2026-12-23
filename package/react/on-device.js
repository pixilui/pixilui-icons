/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-on-device{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-on-device *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-on-device .c{animation:pxi-on-device-c .95s}@keyframes pxi-on-device-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(3px) scale(.6);opacity:0}17%,26%{transform:translateY(-9px) scale(1.1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{opacity:1}46%{transform:translateY(1px) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.4px) rotate(-4deg)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-on-device .f{animation:pxi-on-device-f .95s}@keyframes pxi-on-device-f{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(.9px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.2px)}82%{transform:none}}}.pxi-on-device .f{transform-box:view-box;transform-origin:12px 22px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOnDevice = forwardRef(function IconOnDevice2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-on-device", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-on-device ${className}` : "pxi pxi-on-device",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M5 5.75A3.75 3.75 0 0 1 8.75 2L15.25 2A3.75 3.75 0 0 1 19 5.75L19 18.25A3.75 3.75 0 0 1 15.25 22L8.75 22A3.75 3.75 0 0 1 5 18.25Z" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.25 10.65A1.4 1.4 0 0 1 10.65 9.25L13.35 9.25A1.4 1.4 0 0 1 14.75 10.65L14.75 13.35A1.4 1.4 0 0 1 13.35 14.75L10.65 14.75A1.4 1.4 0 0 1 9.25 13.35Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.75 9.25V7.5M13.25 9.25V7.5M10.75 16.5V14.75M13.25 16.5V14.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconOnDevice
};
