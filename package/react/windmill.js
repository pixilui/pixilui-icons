/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-windmill{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-windmill *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-windmill .b{animation:pxi-windmill-b 1.3s}@keyframes pxi-windmill-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(196deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:rotate(178deg)}96%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-windmill .t{animation:pxi-windmill-t 1.3s}@keyframes pxi-windmill-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.97,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-windmill .b{transform-box:view-box;transform-origin:12px 9px}.pxi-windmill .t{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWindmill = forwardRef(function IconWindmill2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-windmill", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-windmill ${className}` : "pxi pxi-windmill",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M10.3 12.2L8.75 21.5M13.7 12.2L15.25 21.5M6.5 21.5H17.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.99 8.01L17.59 3.41M17.23 3.77L18.72 5.25A0.3 0.3 0 0 1 18.72 5.68L16.45 7.94A0.3 0.3 0 0 1 16.03 7.94L14.55 6.45M12.99 9.99L17.59 14.59M17.23 14.23L15.75 15.72A0.3 0.3 0 0 1 15.32 15.72L13.06 13.45A0.3 0.3 0 0 1 13.06 13.03L14.55 11.55M11.01 9.99L6.41 14.59M6.77 14.23L5.28 12.75A0.3 0.3 0 0 1 5.28 12.32L7.55 10.06A0.3 0.3 0 0 1 7.97 10.06L9.45 11.55M11.01 8.01L6.41 3.41M6.77 3.77L8.25 2.28A0.3 0.3 0 0 1 8.68 2.28L10.94 4.55A0.3 0.3 0 0 1 10.94 4.97L9.45 6.45" }),
          /* @__PURE__ */ jsx("path", { d: "M11.7 9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 9L12.01 9" })
        ]
      }
    )
  ] });
});
export {
  IconWindmill
};
