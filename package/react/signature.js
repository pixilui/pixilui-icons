/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-signature{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-signature *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-signature .s{animation:pxi-signature-s 1.05s}@keyframes pxi-signature-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}70%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-signature .l{animation:pxi-signature-l 1.05s}@keyframes pxi-signature-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.1,1)}56%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.05,1)}94%{transform:none}}}.pxi-signature [pathLength]{stroke-dasharray:1}.pxi-signature .l{transform-box:view-box;transform-origin:3px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSignature = forwardRef(function IconSignature2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-signature", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-signature ${className}` : "pxi pxi-signature",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M3 15.5C5.2 10 7.6 5.6 9 6.3C10.7 7.2 6.3 14.5 7.7 15.3C9 16 10.6 10.9 12 11.3C13.2 11.7 11.7 14.9 13 15.2C14.4 15.5 15.2 12.6 16.6 12.8C17.7 13 17.2 15 21 14.6" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3 20H21" })
        ]
      }
    )
  ] });
});
export {
  IconSignature
};
