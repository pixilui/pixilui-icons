/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-dropbox{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-dropbox *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-dropbox .a{animation:pxi-brand-dropbox-a 1.05s}@keyframes pxi-brand-dropbox-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-1.2px,-1px) rotate(-5deg)}44%{transform:translate(-1.2px,-1px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(.2px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-dropbox .b{animation:pxi-brand-dropbox-b 1.05s}@keyframes pxi-brand-dropbox-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(1.2px,-1px) rotate(5deg)}44%{transform:translate(1.2px,-1px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(-.2px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-dropbox .c{animation:pxi-brand-dropbox-c 1.05s}@keyframes pxi-brand-dropbox-c{0%,20%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.4px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-dropbox .d{animation:pxi-brand-dropbox-d 1.05s}@keyframes pxi-brand-dropbox-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-.7px)}44%{transform:translateX(-.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-dropbox .e{animation:pxi-brand-dropbox-e 1.05s}@keyframes pxi-brand-dropbox-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(.7px)}44%{transform:translateX(.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}.pxi-brand-dropbox path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-dropbox path{fill:#0061FF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandDropbox = forwardRef(function IconBrandDropbox2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-dropbox", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-dropbox ${className}` : "pxi pxi-brand-dropbox",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 3.51L2 6.69L7 9.88L12 6.69Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17 3.51L12 6.69L17 9.88L22 6.69Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M2 13.06L7 16.25L12 13.06L7 9.88Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M17 9.88L12 13.06L17 16.25L22 13.06Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7 17.31L12 20.49L17 17.31L12 14.12Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandDropbox
};
