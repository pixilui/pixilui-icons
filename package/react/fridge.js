/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fridge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fridge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fridge .f{animation:pxi-fridge-f 1s}@keyframes pxi-fridge-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.6px) rotate(-11deg)}28%{transform:translateX(-.6px) rotate(-11deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-2deg)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fridge .a{animation:pxi-fridge-a 1s}@keyframes pxi-fridge-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(4px) scale(1,1.3)}28%{transform:translateX(4px) scale(1,1.3);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fridge .b{animation:pxi-fridge-b 1s}@keyframes pxi-fridge-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(4px) scale(1,1.3)}28%{transform:translateX(4px) scale(1,1.3);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}}.pxi-fridge .f{transform-box:view-box;transform-origin:19px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFridge = forwardRef(function IconFridge2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fridge", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fridge ${className}` : "pxi pxi-fridge",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M5 6.25A3.75 3.75 0 0 1 8.75 2.5L15.25 2.5A3.75 3.75 0 0 1 19 6.25L19 16.25A3.75 3.75 0 0 1 15.25 20L8.75 20A3.75 3.75 0 0 1 5 16.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M5 9.25H19M8 20V21.5M16 20V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.5 5.5V6.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.5 12V15" })
        ] })
      }
    )
  ] });
});
export {
  IconFridge
};
