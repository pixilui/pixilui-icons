/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-subscription{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-subscription *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-subscription .a{animation:pxi-subscription-a 1.05s}@keyframes pxi-subscription-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(390deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(354deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-subscription .s{animation:pxi-subscription-s 1.05s}@keyframes pxi-subscription-s{0%,10%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1.12,1.05)}90%{transform:none}}}.pxi-subscription .a{transform-box:view-box;transform-origin:12px 12px}.pxi-subscription .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSubscription = forwardRef(function IconSubscription2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-subscription", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-subscription ${className}` : "pxi pxi-subscription",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.54 8.92A9 9 0 0 1 18.69 5.98M19.2 2.9L19.03 5.8A0.5 0.5 0 0 1 18.5 6.27L15.6 6.1M20.46 15.08A9 9 0 0 1 5.31 18.02M4.8 21.1L4.97 18.2A0.5 0.5 0 0 1 5.5 17.73L8.4 17.9" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M14.25 9.9C14 9.1 13.1 8.6 12 8.6C10.7 8.6 9.7 9.25 9.7 10.25C9.7 12.6 14.4 11.4 14.4 13.75C14.4 14.75 13.3 15.4 12 15.4C10.8 15.4 9.8 14.9 9.5 14M12 8.6V7.25M12 16.75V15.4" })
        ]
      }
    )
  ] });
});
export {
  IconSubscription
};
