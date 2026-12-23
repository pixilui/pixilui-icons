/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-store{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-store *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-store .a{animation:pxi-store-a .9s}@keyframes pxi-store-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.96,.4)}32%{transform:scale(.96,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.01,1.14)}74%{transform:scale(1,.97)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-store .d{animation:pxi-store-d .9s}@keyframes pxi-store-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1,.1)}46%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1,1.12)}88%{transform:scale(1,.98)}}}.pxi-store .a{transform-box:view-box;transform-origin:12px 3px}.pxi-store .d{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStore = forwardRef(function IconStore2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-store", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-store ${className}` : "pxi pxi-store",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4 12.5V17.25A3.75 3.75 0 0 0 7.75 21H16.25A3.75 3.75 0 0 0 20 17.25V12.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M9.25 21V18A2.75 2.75 0 0 1 14.75 18V21" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.6 4.35A2 2 0 0 1 6.5 3H17.5A2 2 0 0 1 19.4 4.35L21.25 9.25A3.08 3.08 0 0 1 15.1 9.25A3.1 3.1 0 0 1 8.9 9.25A3.08 3.08 0 0 1 2.75 9.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconStore
};
