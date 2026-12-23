/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-edit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-edit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-edit .e{animation:pxi-user-edit-e 1.05s}@keyframes pxi-user-edit-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translate(-12px,2px) rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-9px,-3px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(-3px,-3.4px) rotate(10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(1px,-.8px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-edit .b{animation:pxi-user-edit-b 1.05s}@keyframes pxi-user-edit-b{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-edit .h{animation:pxi-user-edit-h 1.05s}@keyframes pxi-user-edit-h{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-1.4px)}84%{transform:none}}}.pxi-user-edit [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserEdit = forwardRef(function IconUserEdit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-edit", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-edit ${className}` : "pxi pxi-user-edit",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M19.48 13.05A1.4 1.4 0 0 1 21.46 13.05L21.95 13.54A1.4 1.4 0 0 1 21.95 15.52L17.44 20.04A0.5 0.5 0 0 1 17.22 20.16L14.76 20.86A0.5 0.5 0 0 1 14.14 20.24L14.84 17.78A0.5 0.5 0 0 1 14.96 17.56Z" })
        ]
      }
    )
  ] });
});
export {
  IconUserEdit
};
