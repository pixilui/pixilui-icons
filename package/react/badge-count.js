/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-badge-count{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-badge-count *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-badge-count .c{animation:pxi-badge-count-c .9s}@keyframes pxi-badge-count-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.6)}24%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.14)}66%{transform:scale(.96)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-badge-count .n{animation:pxi-badge-count-n .9s}@keyframes pxi-badge-count-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-3px);opacity:0}26%{transform:translateY(4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}52%{transform:translateY(-.6px) scale(1.14)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-badge-count .f{animation:pxi-badge-count-f .9s}@keyframes pxi-badge-count-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(.6px,-.6px) scale(1.03)}26%{transform:translate(.6px,-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translate(-1.2px,1.2px) scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:none}}}.pxi-badge-count .f{transform-box:view-box;transform-origin:3px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBadgeCount = forwardRef(function IconBadgeCount2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-badge-count", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-badge-count ${className}` : "pxi pxi-badge-count",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M11.5 5H7.5A4.75 4.75 0 0 0 2.75 9.75V16.5A4.75 4.75 0 0 0 7.5 21.25H14.25A4.75 4.75 0 0 0 19 16.5V13" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12.8 6.6a4.6 4.6 0 1 1 9.2 0a4.6 4.6 0 1 1 -9.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M16.5 5.5L17.7 4.6V8.75" })
        ]
      }
    )
  ] });
});
export {
  IconBadgeCount
};
