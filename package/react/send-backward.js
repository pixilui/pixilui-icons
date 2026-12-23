/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-send-backward{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-send-backward *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-send-backward .b{animation:pxi-send-backward-b .95s}@keyframes pxi-send-backward-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(4px,4px) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(-3px,-3px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translate(.6px,.6px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-send-backward .a{animation:pxi-send-backward-a .95s}@keyframes pxi-send-backward-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-1.4px,-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(.6px,.6px) scale(1.07)}78%{transform:none}}}.pxi-send-backward .b{transform-box:view-box;transform-origin:15.4px 15.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSendBackward = forwardRef(function IconSendBackward2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-send-backward", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-send-backward ${className}` : "pxi pxi-send-backward",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 6.5A3.5 3.5 0 0 1 6.5 3L11.75 3A3.5 3.5 0 0 1 15.25 6.5L15.25 11.75A3.5 3.5 0 0 1 11.75 15.25L6.5 15.25A3.5 3.5 0 0 1 3 11.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.5 9.25H18.75A2.75 2.75 0 0 1 21.5 12V18.75A2.75 2.75 0 0 1 18.75 21.5H12A2.75 2.75 0 0 1 9.25 18.75V18.5" })
        ]
      }
    )
  ] });
});
export {
  IconSendBackward
};
