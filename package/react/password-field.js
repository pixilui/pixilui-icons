/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-password-field{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-password-field *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-password-field .a{animation:pxi-password-field-a 1.15s}@keyframes pxi-password-field-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.2);opacity:0}24%{transform:rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{opacity:1}46%{transform:rotate(8deg) scale(1.15)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-password-field .b{animation:pxi-password-field-b 1.15s}@keyframes pxi-password-field-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(.2);opacity:0}46%{transform:rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}68%{transform:rotate(8deg) scale(1.15)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-password-field .c{animation:pxi-password-field-c 1.15s}@keyframes pxi-password-field-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(-10.5px)}26%{transform:translateX(-10.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateX(-5px)}48%{transform:translateX(-5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.6px)}76%{opacity:1;animation-timing-function:steps(1)}80%{opacity:0;animation-timing-function:steps(1)}88%{opacity:1}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-password-field .f{animation:pxi-password-field-f 1.15s}@keyframes pxi-password-field-f{0%,22%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:none}45%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}51%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPasswordField = forwardRef(function IconPasswordField2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-password-field", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-password-field ${className}` : "pxi pxi-password-field",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 10.5A4 4 0 0 1 6.25 6.5L17.75 6.5A4 4 0 0 1 21.75 10.5L21.75 13.5A4 4 0 0 1 17.75 17.5L6.25 17.5A4 4 0 0 1 2.25 13.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 10.25L7 13.75M8.52 11.12L5.48 12.88M8.52 12.88L5.48 11.12" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 10.25L12 13.75M13.52 11.12L10.48 12.88M13.52 12.88L10.48 11.12" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M16.75 9.75V14.25" })
        ]
      }
    )
  ] });
});
export {
  IconPasswordField
};
