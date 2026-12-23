/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-angle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-angle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-angle .a{animation:pxi-angle-a 1s}@keyframes pxi-angle-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(48deg)}32%{transform:rotate(48deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(1.5deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-angle .c{animation:pxi-angle-c 1s}@keyframes pxi-angle-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:1;opacity:1}20.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}64%{stroke-dashoffset:0;opacity:1}}}.pxi-angle [pathLength]{stroke-dasharray:1}.pxi-angle .a{transform-box:view-box;transform-origin:3px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAngle = forwardRef(function IconAngle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-angle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-angle ${className}` : "pxi pxi-angle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 20H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 20L15 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M13.5 20A10.5 10.5 0 0 0 9.4 11.7" })
        ]
      }
    )
  ] });
});
export {
  IconAngle
};
