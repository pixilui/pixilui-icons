/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-burger{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-burger *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-burger .t{animation:pxi-burger-t .95s}@keyframes pxi-burger-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(4px) scale(1.08,.72)}28%{transform:translateY(4px) scale(1.08,.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-2px) rotate(-4deg) scale(.97,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.6px) rotate(0deg) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-burger .m{animation:pxi-burger-m .95s}@keyframes pxi-burger-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.6px) scale(1.08,.3)}28%{transform:translateY(1.6px) scale(1.08,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-.8px) scale(1,1.4)}66%{transform:translateY(.2px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-burger .b{animation:pxi-burger-b .95s}@keyframes pxi-burger-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.08,.75)}28%{transform:scale(1.08,.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.98,1.05)}68%{transform:none}}}.pxi-burger .t{transform-box:view-box;transform-origin:12px 10.25px}.pxi-burger .b{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBurger = forwardRef(function IconBurger2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-burger", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-burger ${className}` : "pxi pxi-burger",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M3.75 10.25C3.75 6.25 7 3.5 12 3.5C17 3.5 20.25 6.25 20.25 10.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M2.75 13.75C4.3 13.75 4.3 15 5.85 15C7.4 15 7.4 13.75 8.95 13.75C10.5 13.75 10.5 15 12 15C13.5 15 13.5 13.75 15.05 13.75C16.6 13.75 16.6 15 18.15 15C19.7 15 19.7 13.75 21.25 13.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3.75 18.25H20.25A2.75 2.75 0 0 1 17.5 21H6.5A2.75 2.75 0 0 1 3.75 18.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconBurger
};
