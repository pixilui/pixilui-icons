/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-zendesk{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-zendesk *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-zendesk .a{animation:pxi-brand-zendesk-a 1.05s}@keyframes pxi-brand-zendesk-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-zendesk .b{animation:pxi-brand-zendesk-b 1.05s}@keyframes pxi-brand-zendesk-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-zendesk .c{animation:pxi-brand-zendesk-c 1.05s}@keyframes pxi-brand-zendesk-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(1.2px,-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(-.2px,.2px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-zendesk .d{animation:pxi-brand-zendesk-d 1.05s}@keyframes pxi-brand-zendesk-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-1.2px,1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(.2px,-.2px)}88%{transform:none}}}.pxi-brand-zendesk .a{transform-box:view-box;transform-origin:6.6px 4.4px}.pxi-brand-zendesk .b{transform-box:view-box;transform-origin:17.4px 19.6px}.pxi-brand-zendesk path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandZendesk = forwardRef(function IconBrandZendesk2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-zendesk", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-zendesk ${className}` : "pxi pxi-brand-zendesk",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12.76 4.42V15.57L22 4.42Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 4.42C2 6.97 4.07 9.04 6.62 9.04S11.24 6.97 11.24 4.42Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.24 8.43L2 19.58H11.24Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17.38 14.96A4.62 4.62 0 0 0 12.76 19.58H22C22 17.03 19.93 14.96 17.38 14.96Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandZendesk
};
