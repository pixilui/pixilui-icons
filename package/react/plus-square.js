/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-plus-square{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-plus-square *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plus-square .b{animation:pxi-plus-square-b .9s}@keyframes pxi-plus-square-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-16deg) scale(.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(98deg) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(88deg)}94%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plus-square .h{animation:pxi-plus-square-h .9s}@keyframes pxi-plus-square-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0,1)}30%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.3,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plus-square .v{animation:pxi-plus-square-v .9s}@keyframes pxi-plus-square-v{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,0)}40%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1,1.3)}88%{transform:none}}}.pxi-plus-square .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPlusSquare = forwardRef(function IconPlusSquare2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-plus-square", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-plus-square ${className}` : "pxi pxi-plus-square",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M12 8.1V15.9" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.1 12H15.9" })
        ]
      }
    )
  ] });
});
export {
  IconPlusSquare
};
