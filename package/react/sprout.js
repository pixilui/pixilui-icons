/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sprout{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sprout *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sprout .s{animation:pxi-sprout-s 1s}@keyframes pxi-sprout-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,0)}24%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1,1.1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sprout .a{animation:pxi-sprout-a 1s}@keyframes pxi-sprout-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(8px) scale(0)}34%{transform:translateY(8px) rotate(40deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.6px) rotate(-8deg) scale(1.18)}78%{transform:rotate(3deg) scale(.97)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sprout .b{animation:pxi-sprout-b 1s}@keyframes pxi-sprout-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(10px) scale(0)}42%{transform:translateY(10px) rotate(-40deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px) rotate(8deg) scale(1.18)}86%{transform:rotate(-3deg) scale(.97)}98%{transform:none}}}.pxi-sprout .s{transform-box:view-box;transform-origin:12px 21.25px}.pxi-sprout .a{transform-box:view-box;transform-origin:12px 12.5px}.pxi-sprout .b{transform-box:view-box;transform-origin:12px 10px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSprout = forwardRef(function IconSprout2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sprout", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sprout ${className}` : "pxi pxi-sprout",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 21.25V12.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 12.5C12 8.5 9 6.25 3.75 6.25C3.75 10.75 7 12.9 12 12.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 10C12 5.75 15 3 20.25 3C20.25 8 17 10.4 12 10Z" })
        ]
      }
    )
  ] });
});
export {
  IconSprout
};
