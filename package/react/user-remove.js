/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-remove .m{animation:pxi-user-remove-m .8s}@keyframes pxi-user-remove-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(4px) scale(.3,1);opacity:0}19%,26%{transform:translateX(4px) scale(.3,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}52%{transform:translateX(-1.2px) scale(1.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-remove .u{animation:pxi-user-remove-u .8s}@keyframes pxi-user-remove-u{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-1.6px) rotate(-3deg) scale(.96)}78%{transform:translateX(.3px) rotate(.6deg)}}}.pxi-user-remove .u{transform-box:view-box;transform-origin:10.75px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserRemove = forwardRef(function IconUserRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-remove ${className}` : "pxi pxi-user-remove",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "u", children: [
            /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M14.75 18H21.25" })
        ]
      }
    )
  ] });
});
export {
  IconUserRemove
};
