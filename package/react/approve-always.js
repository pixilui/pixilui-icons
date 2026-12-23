/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-approve-always{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-approve-always *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-approve-always .r{animation:pxi-approve-always-r 1.2s}@keyframes pxi-approve-always-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(372deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(358deg)}94%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-approve-always .k{animation:pxi-approve-always-k 1.2s}@keyframes pxi-approve-always-k{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}64%{stroke-dashoffset:0;opacity:1}}}.pxi-approve-always [pathLength]{stroke-dasharray:1}.pxi-approve-always .r{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconApproveAlways = forwardRef(function IconApproveAlways2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-approve-always", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-approve-always ${className}` : "pxi pxi-approve-always",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M16.34 3.83A9.25 9.25 0 1 1 6.31 4.71" }),
            /* @__PURE__ */ jsx("path", { d: "M2.9 4.75H5.6A.9 .9 0 0 0 6.5 3.85V1.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M7.86 12.53L10.54 15.11A0.4 0.4 0 0 0 11.12 15.07L16.14 8.97" })
        ]
      }
    )
  ] });
});
export {
  IconApproveAlways
};
