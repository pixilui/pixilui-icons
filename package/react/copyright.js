/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-copyright{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-copyright *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-copyright .c{animation:pxi-copyright-c .95s}@keyframes pxi-copyright-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(50deg) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-395deg) scale(1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(-352deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-copyright .o{animation:pxi-copyright-o .95s}@keyframes pxi-copyright-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(.99)}92%{transform:none}}}.pxi-copyright .c{transform-box:view-box;transform-origin:12px 12px}.pxi-copyright .o{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCopyright = forwardRef(function IconCopyright2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-copyright", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-copyright ${className}` : "pxi pxi-copyright",
        children: [
          /* @__PURE__ */ jsx("path", { className: "o", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M14.83 14.83A4 4 0 1 1 14.83 9.17" })
        ]
      }
    )
  ] });
});
export {
  IconCopyright
};
