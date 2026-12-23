/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-clerk{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-clerk *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-clerk .r{animation:pxi-brand-clerk-r 1.05s}@keyframes pxi-brand-clerk-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-2deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-clerk .h{animation:pxi-brand-clerk-h 1.05s}@keyframes pxi-brand-clerk-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1px) scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-1px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-clerk .b{animation:pxi-brand-clerk-b 1.05s}@keyframes pxi-brand-clerk-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}.pxi-brand-clerk .r{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-clerk path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-clerk path{fill:#6C47FF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandClerk = forwardRef(function IconBrandClerk2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-clerk", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-clerk ${className}` : "pxi pxi-brand-clerk",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M19.892 19.358L17.491 16.957A.475 .475 0 0 0 16.907 16.887A5.708 5.708 0 0 1 11.007 16.887A.48 .48 0 0 0 10.423 16.957L8.023 19.358A.48 .48 0 0 0 7.937 19.933A.5 .5 0 0 0 8.075 20.088A10 10 0 0 0 19.836 20.088A.483 .483 0 0 0 20.035 19.735A.483 .483 0 0 0 19.892 19.358" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M19.893 4.634L17.493 7.034A.475 .475 0 0 1 16.909 7.104A5.714 5.714 0 0 0 9.27 8.733A5.717 5.717 0 0 0 8.252 11.81A5.717 5.717 0 0 0 9.067 14.947A.475 .475 0 0 1 8.998 15.529L6.597 17.929A.472 .472 0 0 1 5.877 17.877A9.994 9.994 0 0 1 7.643 4.25A9.992 9.992 0 0 1 19.84 3.913A.475 .475 0 0 1 20.033 4.261A.475 .475 0 0 1 19.893 4.634" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M13.962 14.852A2.856 2.856 0 1 0 13.962 9.14A2.856 2.856 0 0 0 13.962 14.852" })
        ]
      }
    )
  ] });
});
export {
  IconBrandClerk
};
