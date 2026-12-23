/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-banner{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-banner *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-banner .b{animation:pxi-banner-b 1.05s}@keyframes pxi-banner-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-4px) scale(1,.4);opacity:0}24%{transform:translateY(-5px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{opacity:1}52%{transform:translateY(.8px) scale(1,1.06)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-banner .p{animation:pxi-banner-p 1.05s}@keyframes pxi-banner-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-1.6px) scale(1,1.18)}28%{transform:translateY(-1.6px) scale(1,1.18);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.6px) scale(1,.94)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-banner .t{animation:pxi-banner-t 1.05s}@keyframes pxi-banner-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-6px)}28%{transform:translateY(-6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(1px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-banner .x{animation:pxi-banner-x 1.05s}@keyframes pxi-banner-x{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(100deg)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-banner .b{transform-box:view-box;transform-origin:12px 2.25px}.pxi-banner .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBanner = forwardRef(function IconBanner2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-banner", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-banner ${className}` : "pxi pxi-banner",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 5A2.75 2.75 0 0 1 5 2.25L19 2.25A2.75 2.75 0 0 1 21.75 5L21.75 6.25A2.75 2.75 0 0 1 19 9L5 9A2.75 2.75 0 0 1 2.25 6.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M6 5.63H11.5" }),
            /* @__PURE__ */ jsx("path", { className: "x", d: "M16.3 4.53L18.5 6.73M18.5 4.53L16.3 6.73" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M3.75 12.5L3.75 17.5A4 4 0 0 0 7.75 21.5L16.25 21.5A4 4 0 0 0 20.25 17.5L20.25 12.5" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M8 13.5H16" })
        ]
      }
    )
  ] });
});
export {
  IconBanner
};
