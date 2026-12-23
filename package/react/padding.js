/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-padding{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-padding *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-padding .i{animation:pxi-padding-i .95s}@keyframes pxi-padding-i{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.5)}32%{transform:scale(1.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(.65)}74%{transform:scale(1.08)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-padding .t{animation:pxi-padding-t .95s}@keyframes pxi-padding-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.2);opacity:0}34%{transform:scale(1.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}60%{transform:scale(.86)}78%{transform:scale(1.03)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-padding .o{animation:pxi-padding-o .95s}@keyframes pxi-padding-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.06)}32%{transform:scale(1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(.95)}74%{transform:none}}}.pxi-padding .t{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPadding = forwardRef(function IconPadding2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-padding", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-padding ${className}` : "pxi pxi-padding",
        children: [
          /* @__PURE__ */ jsx("path", { className: "o", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "i", d: "M8.25 10.25A2 2 0 0 1 10.25 8.25L13.75 8.25A2 2 0 0 1 15.75 10.25L15.75 13.75A2 2 0 0 1 13.75 15.75L10.25 15.75A2 2 0 0 1 8.25 13.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M12 3.1V5.4M12 18.6V20.9M3.1 12H5.4M18.6 12H20.9" })
        ]
      }
    )
  ] });
});
export {
  IconPadding
};
