/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-live-logs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-live-logs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-live-logs .a{animation:pxi-live-logs-a 1.2s}@keyframes pxi-live-logs-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-2px);opacity:0}19%{transform:translateY(9px);opacity:0}60%{transform:translateY(9px);opacity:0;animation-timing-function:steps(1)}61%{transform:translate(0,0);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{opacity:1}100%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-live-logs .b{animation:pxi-live-logs-b 1.2s}@keyframes pxi-live-logs-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-4.5px) scale(.56,1)}56%{transform:translateY(-4.5px) scale(.56,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-live-logs .c{animation:pxi-live-logs-c 1.2s}@keyframes pxi-live-logs-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-4.5px) scale(1.4,1)}56%{transform:translateY(-4.5px) scale(1.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-live-logs .d{animation:pxi-live-logs-d 1.2s}@keyframes pxi-live-logs-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.35)}42%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.35)}74%{transform:none}}}.pxi-live-logs .b{transform-box:view-box;transform-origin:6.25px 12px}.pxi-live-logs .c{transform-box:view-box;transform-origin:6.25px 16.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLiveLogs = forwardRef(function IconLiveLogs2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-live-logs", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-live-logs ${className}` : "pxi pxi-live-logs",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 7.75A4.75 4.75 0 0 1 7 3L17 3A4.75 4.75 0 0 1 21.75 7.75L21.75 16.25A4.75 4.75 0 0 1 17 21L7 21A4.75 4.75 0 0 1 2.25 16.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M16.3 7.4a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0ZM17.1 7.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.4 7.4L17.41 7.4" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.25 7.5H12" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.25 12H16.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M6.25 16.5H13.5" })
        ]
      }
    )
  ] });
});
export {
  IconLiveLogs
};
