/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-push-button{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-push-button *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-push-button .b{animation:pxi-push-button-b .85s}@keyframes pxi-push-button-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(3.2px) scale(1.02,.88)}32%{transform:translateY(3.2px) scale(1.02,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1.6px) scale(.99,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(.2px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-push-button .s{animation:pxi-push-button-s .85s}@keyframes pxi-push-button-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.3,1)}32%{transform:scale(1.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.76,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-push-button .b{transform-box:view-box;transform-origin:12px 14.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPushButton = forwardRef(function IconPushButton2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-push-button", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-push-button ${className}` : "pxi pxi-push-button",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 9.25A4.75 4.75 0 0 1 7 4.5L17 4.5A4.75 4.75 0 0 1 21.75 9.25L21.75 9.75A4.75 4.75 0 0 1 17 14.5L7 14.5A4.75 4.75 0 0 1 2.25 9.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "t", d: "M8.5 9.5H15.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M6.5 18.75H17.5" })
        ]
      }
    )
  ] });
});
export {
  IconPushButton
};
