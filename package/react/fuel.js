/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fuel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fuel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fuel .h{animation:pxi-fuel-h .95s}@keyframes pxi-fuel-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(1px,-2.4px) rotate(8deg)}26%{transform:translate(1px,-2.4px) rotate(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(.8px) rotate(-2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fuel .b{animation:pxi-fuel-b .95s}@keyframes pxi-fuel-b{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.98,1.03)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fuel .l{animation:pxi-fuel-l .64s calc(var(--i)*110ms)}@keyframes pxi-fuel-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(0,1)}44%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.3,1)}100%{transform:scale(1)}}}.pxi-fuel .h{transform-box:view-box;transform-origin:14px 14px}.pxi-fuel .l{transform-box:view-box;transform-origin:7px 16px}.pxi-fuel .b{transform-box:view-box;transform-origin:9px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFuel = forwardRef(function IconFuel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fuel", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fuel ${className}` : "pxi pxi-fuel",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M4 21V6.25A3.5 3.5 0 0 1 7.5 2.75H10.5A3.5 3.5 0 0 1 14 6.25V21" }),
            /* @__PURE__ */ jsx("path", { d: "M7 7H11V10H7Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M2.25 21H15.75" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M14 12.5H15.5A1.75 1.75 0 0 1 17.25 14.25V16.5A1.9 1.9 0 0 0 21.05 16.5V9.25L18 5.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M7 14.5H11" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M7 17.5H11" })
        ]
      }
    )
  ] });
});
export {
  IconFuel
};
