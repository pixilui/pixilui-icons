/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-django{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-django *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-django .t{animation:pxi-brand-django-t 1s}@keyframes pxi-brand-django-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-3px) rotate(90deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.3px) rotate(180deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.6px) rotate(180deg)}86%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-django .j{animation:pxi-brand-django-j 1s}@keyframes pxi-brand-django-j{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(1px) scale(1,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-django .d{animation:pxi-brand-django-d 1s}@keyframes pxi-brand-django-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(.3px)}78%{transform:none}}}.pxi-brand-django .j{transform-box:view-box;transform-origin:19px 22px}.pxi-brand-django path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandDjango = forwardRef(function IconBrandDjango2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-django", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-django ${className}` : "pxi pxi-brand-django",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.29 2H14.56V17.14C12.88 17.46 11.65 17.58 10.31 17.58C6.32 17.58 4.24 15.78 4.24 12.32C4.24 8.98 6.45 6.82 9.87 6.82C10.4 6.82 10.8 6.86 11.29 6.99ZM11.29 9.62A3.25 3.25 0 0 0 10.18 9.45C8.53 9.45 7.57 10.47 7.57 12.25C7.57 14 8.49 14.95 10.16 14.95C10.52 14.95 10.82 14.93 11.29 14.87V9.62Z" }),
          /* @__PURE__ */ jsx("path", { className: "j", d: "M19.76 7.05V14.63C19.76 17.24 19.57 18.5 19 19.58C18.47 20.62 17.77 21.28 16.32 22L13.29 20.56C14.73 19.88 15.43 19.28 15.88 18.37C16.34 17.43 16.49 16.35 16.49 13.51V7.05Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M16.49 2.02H19.76V5.37H16.49Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandDjango
};
