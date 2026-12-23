/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dog{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dog *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dog .h{animation:pxi-dog-h 1.1s}@keyframes pxi-dog-h{0%{animation-timing-function:ease-in-out}10%{transform:rotate(-17deg);animation-timing-function:ease-in-out}22%{transform:rotate(17deg);animation-timing-function:ease-in-out}34%{transform:rotate(-15deg);animation-timing-function:ease-in-out}46%{transform:rotate(13deg);animation-timing-function:ease-in-out}58%{transform:rotate(-8deg);animation-timing-function:ease-in-out}70%{transform:rotate(4deg);animation-timing-function:ease-in-out}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dog .a{animation:pxi-dog-a 1.1s}@keyframes pxi-dog-a{0%{animation-timing-function:ease-in-out}12%{transform:rotate(40deg);animation-timing-function:ease-in-out}24%{transform:rotate(-14deg);animation-timing-function:ease-in-out}36%{transform:rotate(34deg);animation-timing-function:ease-in-out}48%{transform:rotate(-10deg);animation-timing-function:ease-in-out}60%{transform:rotate(18deg);animation-timing-function:ease-in-out}74%{transform:rotate(-4deg);animation-timing-function:ease-in-out}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dog .b{animation:pxi-dog-b 1.1s}@keyframes pxi-dog-b{0%{animation-timing-function:ease-in-out}12%{transform:rotate(14deg);animation-timing-function:ease-in-out}24%{transform:rotate(-40deg);animation-timing-function:ease-in-out}36%{transform:rotate(10deg);animation-timing-function:ease-in-out}48%{transform:rotate(-34deg);animation-timing-function:ease-in-out}60%{transform:rotate(6deg);animation-timing-function:ease-in-out}74%{transform:rotate(-14deg);animation-timing-function:ease-in-out}88%{transform:none}}}.pxi-dog .h{transform-box:view-box;transform-origin:12px 19px}.pxi-dog .a{transform-box:view-box;transform-origin:7.25px 6.25px}.pxi-dog .b{transform-box:view-box;transform-origin:16.75px 6.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDog = forwardRef(function IconDog2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dog", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dog ${className}` : "pxi pxi-dog",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M7.25 6.25C8.6 5.25 10.2 4.75 12 4.75C13.8 4.75 15.4 5.25 16.75 6.25L18.75 13.5A6.75 6.75 0 0 1 5.25 13.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7.25 6.25C5.5 4.75 3 5.75 2.75 8.75C2.6 11 3.4 13.5 5.25 13.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.75 6.25C18.5 4.75 21 5.75 21.25 8.75C21.4 11 20.6 13.5 18.75 13.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.95 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.25 11L9.26 11M14.45 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.75 11L14.76 11" }),
          /* @__PURE__ */ jsx("path", { d: "M10.75 14.25H13.25L12 15.6ZM12 15.6V17.25" })
        ] })
      }
    )
  ] });
});
export {
  IconDog
};
