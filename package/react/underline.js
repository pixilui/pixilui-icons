/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-underline{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-underline *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-underline .u{animation:pxi-underline-u .8s}@keyframes pxi-underline-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(1.2px) scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.4px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-underline .l{animation:pxi-underline-l .8s}@keyframes pxi-underline-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.2,1)}40%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(.5px) scale(1.1,1)}80%{transform:translateY(-.1px) scale(.98,1)}}}.pxi-underline .u{transform-box:view-box;transform-origin:12px 16.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUnderline = forwardRef(function IconUnderline2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-underline", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-underline ${className}` : "pxi pxi-underline",
        children: [
          /* @__PURE__ */ jsx("path", { className: "u", d: "M6.25 3.5V10.75A5.75 5.75 0 0 0 17.75 10.75V3.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5 20.75H19" })
        ]
      }
    )
  ] });
});
export {
  IconUnderline
};
