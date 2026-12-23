/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cron{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cron *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cron .m{animation:pxi-cron-m 1s}@keyframes pxi-cron-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(740deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(716deg)}86%{transform:rotate(720deg)}100%{transform:rotate(720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cron .r{animation:pxi-cron-r 1s}@keyframes pxi-cron-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-4deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cron .c{animation:pxi-cron-c 1s}@keyframes pxi-cron-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-4px);opacity:0}15%,52%{transform:translateX(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{opacity:1}74%{transform:translateX(1.6px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cron .u{animation:pxi-cron-u 1s}@keyframes pxi-cron-u{0%{opacity:1;animation-timing-function:steps(1)}8%{opacity:0;animation-timing-function:steps(1)}68%{opacity:1;animation-timing-function:steps(1)}77%{opacity:0;animation-timing-function:steps(1)}86%{opacity:1}}}.pxi-cron .m{transform-box:view-box;transform-origin:12px 12px}.pxi-cron .r{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCron = forwardRef(function IconCron2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cron", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cron ${className}` : "pxi pxi-cron",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M21.1 10.4A9.25 9.25 0 1 0 10.4 21.1" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M12 7V12" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M14 14.5L16.77 17.06A0.6 0.6 0 0 1 16.77 17.94L14 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M18.75 20.75H22" })
        ]
      }
    )
  ] });
});
export {
  IconCron
};
