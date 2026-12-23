/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-elevenlabs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-elevenlabs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-elevenlabs .a{animation:pxi-brand-elevenlabs-a 1.05s}@keyframes pxi-brand-elevenlabs-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1,.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:scale(1,1.03)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-elevenlabs .b{animation:pxi-brand-elevenlabs-b 1.05s}@keyframes pxi-brand-elevenlabs-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(1,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(1,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-brand-elevenlabs path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandElevenlabs = forwardRef(function IconBrandElevenlabs2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-elevenlabs", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-elevenlabs ${className}` : "pxi pxi-brand-elevenlabs",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.84 2V22H9.95V2Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.05 2V22H18.16V2Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandElevenlabs
};
