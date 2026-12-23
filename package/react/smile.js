/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-smile{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-smile *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smile .f{animation:pxi-smile-f .9s}@keyframes pxi-smile-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-9deg)}58%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smile .r{animation:pxi-smile-r .9s}@keyframes pxi-smile-r{0%,24%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1.5,.35)}54%{transform:scale(1.5,.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1,1.2)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smile .l{animation:pxi-smile-l .9s}@keyframes pxi-smile-l{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:scale(1,1.35)}54%{transform:scale(1,1.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smile .m{animation:pxi-smile-m .9s}@keyframes pxi-smile-m{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.14,1.18)}58%{transform:scale(1.14,1.18);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(.98)}}}.pxi-smile .f{transform-box:view-box;transform-origin:12px 12px}.pxi-smile .m{transform-box:view-box;transform-origin:12px 14.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSmile = forwardRef(function IconSmile2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-smile", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-smile ${className}` : "pxi pxi-smile",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M8.75 8.75V10" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M15.25 8.75V10" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M7.75 14.25A5 5 0 0 0 16.25 14.25" })
        ] })
      }
    )
  ] });
});
export {
  IconSmile
};
