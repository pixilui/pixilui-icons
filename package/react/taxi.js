/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-taxi{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-taxi *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-taxi .c{animation:pxi-taxi-c 1s}@keyframes pxi-taxi-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(1px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-2px) rotate(-4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(1px) rotate(1deg) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.4px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-taxi .s{animation:pxi-taxi-s 1s}@keyframes pxi-taxi-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.7)}34%{transform:scale(1.15)}50%{transform:scale(.7)}64%{transform:scale(1.14)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-taxi .h{animation:pxi-taxi-h 1s}@keyframes pxi-taxi-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.6)}34%{transform:scale(1.2)}50%{transform:scale(.6)}64%{transform:scale(1.2)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-taxi .w{animation:pxi-taxi-w 1s}@keyframes pxi-taxi-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:none}100%{transform:none}}}.pxi-taxi .c{transform-box:view-box;transform-origin:12px 20px}.pxi-taxi .s{transform-box:view-box;transform-origin:12px 5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTaxi = forwardRef(function IconTaxi2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-taxi", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-taxi ${className}` : "pxi pxi-taxi",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { className: "s", d: "M9.25 3.25A1 1 0 0 1 10.25 2.25L13.75 2.25A1 1 0 0 1 14.75 3.25L14.75 4A1 1 0 0 1 13.75 5L10.25 5A1 1 0 0 1 9.25 4Z" }),
            /* @__PURE__ */ jsx("path", { d: "M4.4 12.25L6 7.2A3 3 0 0 1 8.85 5H15.15A3 3 0 0 1 18 7.2L19.6 12.25" }),
            /* @__PURE__ */ jsx("path", { d: "M2.5 15A2.75 2.75 0 0 1 5.25 12.25L18.75 12.25A2.75 2.75 0 0 1 21.5 15L21.5 16.5A2.75 2.75 0 0 1 18.75 19.25L5.25 19.25A2.75 2.75 0 0 1 2.5 16.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M6.1 15.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.4 15.75L6.41 15.75M17.3 15.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.6 15.75L17.61 15.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M5.25 19.25V21.25M18.75 19.25V21.25" })
        ]
      }
    )
  ] });
});
export {
  IconTaxi
};
