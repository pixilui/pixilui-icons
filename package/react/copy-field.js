/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-copy-field{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-copy-field *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-copy-field .a{animation:pxi-copy-field-a 1s}@keyframes pxi-copy-field-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-2.6px,2.4px)}38%{transform:translate(-2.6px,2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(.7px,-.7px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-copy-field .b{animation:pxi-copy-field-b 1s}@keyframes pxi-copy-field-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(.6px,-.6px)}38%{transform:translate(.6px,-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(-.4px,.4px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-copy-field .t{animation:pxi-copy-field-t 1s}@keyframes pxi-copy-field-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.15,1)}34%{transform:scale(1.15,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-copy-field .f{animation:pxi-copy-field-f 1s}@keyframes pxi-copy-field-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-.6px)}68%{transform:none}}}.pxi-copy-field .t{transform-box:view-box;transform-origin:6px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCopyField = forwardRef(function IconCopyField2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-copy-field", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-copy-field ${className}` : "pxi pxi-copy-field",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12 17.5L5.85 17.5A3.6 3.6 0 0 1 2.25 13.9L2.25 10.1A3.6 3.6 0 0 1 5.85 6.5L19.25 6.5A2.5 2.5 0 0 1 21.75 9L21.75 9" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M6 12H10.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M14.75 14.2A2.2 2.2 0 0 1 16.95 12L19.55 12A2.2 2.2 0 0 1 21.75 14.2L21.75 18.3A2.2 2.2 0 0 1 19.55 20.5L16.95 20.5A2.2 2.2 0 0 1 14.75 18.3Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 14.5V20.25A2.75 2.75 0 0 0 14.75 23H17" })
        ]
      }
    )
  ] });
});
export {
  IconCopyField
};
