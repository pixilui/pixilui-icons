/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-app-window{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-app-window *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-app-window .w{animation:pxi-app-window-w .8s}@keyframes pxi-app-window-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(3.4px) scale(.42,.3)}40%{transform:translateY(3.4px) scale(.42,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.4px) scale(1.04)}84%{transform:scale(.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-app-window .d{animation:pxi-app-window-d .76s calc(var(--i)*50ms)}@keyframes pxi-app-window-d{0%,52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.8px) scale(1.2)}86%{transform:translateY(.1px)}}}.pxi-app-window .w{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAppWindow = forwardRef(function IconAppWindow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-app-window", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-app-window ${className}` : "pxi pxi-app-window",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 8.5A4.75 4.75 0 0 1 7 3.75L17 3.75A4.75 4.75 0 0 1 21.75 8.5L21.75 15.5A4.75 4.75 0 0 1 17 20.25L7 20.25A4.75 4.75 0 0 1 2.25 15.5ZM2.25 8.75H21.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M5.6 6.3a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5.9 6.3L5.91 6.3" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M8.2 6.3a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.5 6.3L8.51 6.3" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M10.8 6.3a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.1 6.3L11.11 6.3" })
        ] })
      }
    )
  ] });
});
export {
  IconAppWindow
};
