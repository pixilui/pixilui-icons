/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tent .t{animation:pxi-tent-t 1.05s}@keyframes pxi-tent-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1.15,.12)}26%{transform:scale(1.15,.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(.95,1.1)}64%{transform:scale(1.02,.98)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tent .a{animation:pxi-tent-a 1.05s}@keyframes pxi-tent-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,0)}40%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tent .b{animation:pxi-tent-b 1.05s}@keyframes pxi-tent-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,0)}40%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-tent .a{transform-box:view-box;transform-origin:12px 11.5px}.pxi-tent .b{transform-box:view-box;transform-origin:12px 11.5px}.pxi-tent .t{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTent = forwardRef(function IconTent2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tent", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tent ${className}` : "pxi pxi-tent",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M12 4.25L2.75 20.25H21.25ZM10.75 2.25L12 4.25L13.25 2.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 11.5L8 20.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 11.5L16 20.25" })
        ]
      }
    )
  ] });
});
export {
  IconTent
};
