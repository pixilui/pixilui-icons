/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-circle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-circle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-circle .h{animation:pxi-user-circle-h .85s}@keyframes pxi-user-circle-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(7px) scale(.5);opacity:0}28%{transform:translateY(7px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}56%{transform:translateY(-1.1px) scale(1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(.2px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-circle .b{animation:pxi-user-circle-b .85s}@keyframes pxi-user-circle-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(2.5px) scale(.8,.2);opacity:0}24%{transform:translateY(2.5px) scale(.8,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}52%{transform:translateY(-.5px) scale(1,1.12)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-circle .r{animation:pxi-user-circle-r .85s}@keyframes pxi-user-circle-r{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.04)}74%{transform:scale(.99)}88%{transform:none}}}.pxi-user-circle .b{transform-box:view-box;transform-origin:12px 18.8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserCircle = forwardRef(function IconUserCircle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-circle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-circle ${className}` : "pxi pxi-user-circle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.9 9.75a3.1 3.1 0 1 1 6.2 0a3.1 3.1 0 1 1 -6.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.9 18.8C7 16.75 9.2 15.6 12 15.6C14.8 15.6 17 16.75 18.1 18.8" })
        ]
      }
    )
  ] });
});
export {
  IconUserCircle
};
