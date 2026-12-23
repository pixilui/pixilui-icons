/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-boolean{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-boolean *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-boolean .f{animation:pxi-boolean-f 1.05s}@keyframes pxi-boolean-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(-.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(-1,1.04)}52%{transform:scale(-1,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:scale(1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-boolean .a{animation:pxi-boolean-a 1.05s}@keyframes pxi-boolean-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(3px) scale(.2,1);opacity:0}78%{transform:translateX(3px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}81%{opacity:1}92%{transform:scale(1.12)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-boolean .b{animation:pxi-boolean-b 1.05s}@keyframes pxi-boolean-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(.2,1);opacity:0}78%{transform:translateX(-3px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}81%{opacity:1}92%{transform:scale(1.12)}100%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBoolean = forwardRef(function IconBoolean2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-boolean", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-boolean ${className}` : "pxi pxi-boolean",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M1.75 11.75A5.5 5.5 0 0 1 7.25 6.25L16.75 6.25A5.5 5.5 0 0 1 22.25 11.75L22.25 12.25A5.5 5.5 0 0 1 16.75 17.75L7.25 17.75A5.5 5.5 0 0 1 1.75 12.25ZM12 6.25V17.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.41 12.24L5.97 13.74A0.4 0.4 0 0 0 6.55 13.71L9.59 10.01" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.3 10.3L18.7 13.7M18.7 10.3L15.3 13.7" })
        ]
      }
    )
  ] });
});
export {
  IconBoolean
};
