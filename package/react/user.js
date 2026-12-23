/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user .h{animation:pxi-user-h .85s}@keyframes pxi-user-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(1.7px) rotate(-6deg)}34%{transform:translateY(1.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(-1.1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(.3px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user .b{animation:pxi-user-b .85s}@keyframes pxi-user-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.95,1.12)}36%{transform:scale(.95,1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.04,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(.99,1.02)}}}.pxi-user .b{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUser = forwardRef(function IconUser2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user ${className}` : "pxi pxi-user",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4 20.75C4 16.9 7.4 14.25 12 14.25C16.6 14.25 20 16.9 20 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M7.75 7a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconUser
};
