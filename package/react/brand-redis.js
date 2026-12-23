/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-redis{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-redis *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-redis .w{animation:pxi-brand-redis-w .95s}@keyframes pxi-brand-redis-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-1.4px) skewX(10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(1.6px) skewX(-12deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateX(-.3px) skewX(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-brand-redis .w{transform-box:view-box;transform-origin:12px 21px}.pxi-brand-redis path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-redis path{fill:#FF4438}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandRedis = forwardRef(function IconBrandRedis2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-redis", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-redis ${className}` : "pxi pxi-brand-redis",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M20.93 12.95C19.54 14.7 18.05 16.69 15.06 16.69C12.39 16.69 11.4 14.34 11.33 12.42C11.91 13.66 13.05 14.66 14.84 14.61C18.27 14.5 20.62 11.4 20.62 8.58C20.62 5.21 18.1 2.77 13.73 2.77C10.61 2.77 6.73 3.96 4.19 5.84C4.16 7.78 5.24 10.3 5.62 10.02C7.83 8.43 9.58 7.41 11.28 6.9C8.77 9.7 2.74 16.21 2 17.35C2.08 18.41 3.38 21.23 4.02 21.23C4.21 21.23 4.38 21.12 4.57 20.92A84.17 84.17 0 0 0 9.19 15.29C9.38 17.87 10.65 21.03 14.2 21.03C17.38 21.03 20.54 18.74 21.98 13.56C22.14 12.93 21.37 12.43 20.93 12.96ZM17.3 8.78C17.3 10.41 15.7 11.21 14.23 11.21A3.71 3.71 0 0 1 12.37 10.74C13.24 9.41 14.11 8.05 15.04 6.59C16.69 6.87 17.3 7.79 17.3 8.78" })
      }
    )
  ] });
});
export {
  IconBrandRedis
};
