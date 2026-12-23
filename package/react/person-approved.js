/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-person-approved{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-person-approved *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=approved],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-person-approved .h{animation:pxi-person-approved-nod .6s}@keyframes pxi-person-approved-nod{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(2.2px) rotate(-8deg)}65%{transform:translateY(-.6px) rotate(2deg)}}:is([data-state=approved],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-person-approved .u{animation:pxi-person-approved-dip .6s}@keyframes pxi-person-approved-dip{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(.9px)}65%{transform:translateY(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-person-approved .c{animation:pxi-redraw .65s linear}[data-state=approved] .pxi-person-approved .c{animation:pxi-draw .3s cubic-bezier(.23,1,.32,1) .16s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-person-approved .c{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPersonApproved = forwardRef(function IconPersonApproved2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-person-approved", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-person-approved ${className}` : "pxi pxi-person-approved",
        children: [
          /* @__PURE__ */ jsx("path", { className: "u", d: "M3 20.5C3 16.6 6.4 14 11 14C12.2 14 13.3 14.2 14.3 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.75 6.75a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M14.25 18.9L16.4 20.97A0.4 0.4 0 0 0 16.98 20.95L21.5 16" })
        ]
      }
    )
  ] });
});
export {
  IconPersonApproved
};
