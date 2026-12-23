/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ethereum{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ethereum *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ethereum .a{animation:pxi-ethereum-a 1s}@keyframes pxi-ethereum-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-1px) scale(.08,1)}26%{transform:translateY(-1px) scale(.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.06,1)}66%{transform:translateY(.5px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ethereum .b{animation:pxi-ethereum-b 1s}@keyframes pxi-ethereum-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(.5px) scale(.08,1)}34%{transform:translateY(.5px) scale(.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-.8px) scale(1.08,1)}80%{transform:none}}}.pxi-ethereum .a{transform-box:view-box;transform-origin:12px 9px}.pxi-ethereum .b{transform-box:view-box;transform-origin:12px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEthereum = forwardRef(function IconEthereum2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ethereum", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ethereum ${className}` : "pxi pxi-ethereum",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M11 3.27A1.2 1.2 0 0 1 13 3.27L18.22 11.19A0.9 0.9 0 0 1 17.9 12.47L12.58 15.43A1.2 1.2 0 0 1 11.42 15.43L6.1 12.47A0.9 0.9 0 0 1 5.78 11.19ZM5.6 11.8L11.85 9.31A0.4 0.4 0 0 1 12.15 9.31L18.4 11.8" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M11.58 18.68A0.9 0.9 0 0 0 12.42 18.68L15.52 17.05A0.5 0.5 0 0 1 16.12 17.83L12.82 21.49A1.1 1.1 0 0 1 11.18 21.49L7.88 17.83A0.5 0.5 0 0 1 8.48 17.05Z" })
        ]
      }
    )
  ] });
});
export {
  IconEthereum
};
