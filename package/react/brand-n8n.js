/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-n8n{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-n8n *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-n8n .w{animation:pxi-brand-n8n-w 1.05s}@keyframes pxi-brand-n8n-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.7,1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(1.06,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(.98,1.03)}92%{transform:none}}}.pxi-brand-n8n .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-n8n path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-n8n path{fill:#EA4B71}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandN8n = forwardRef(function IconBrandN8n2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-n8n", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-n8n ${className}` : "pxi pxi-brand-n8n",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M6 16C6.38 16 6.5 15.88 6.5 15.5V14.5C6.5 13 7 12.5 8.5 12.5H9.5C11 12.5 11.5 13 11.5 14.5V15.5C11.5 15.88 11.63 16 12 16S12.5 15.88 12.5 15.5V14.5C12.5 13 13 12.5 14.5 12.5H15.5C17 12.5 17.5 13 17.5 14.5V15.5C17.5 15.88 17.62 16 18 16S18.5 15.88 18.5 15.5V14.5C18.5 13 19 12.5 20.5 12.5H21.5C21.88 12.5 22 12.38 22 12S21.88 11.5 21.5 11.5H20.5C19 11.5 18.5 11 18.5 9.5V8.5C18.5 8.12 18.38 8 18 8S17.5 8.12 17.5 8.5V9.5C17.5 11 17 11.5 15.5 11.5H14.5C13 11.5 12.5 11 12.5 9.5V8.5C12.5 8.12 12.38 8 12 8S11.5 8.12 11.5 8.5V9.5C11.5 11 11 11.5 9.5 11.5H8.5C7 11.5 6.5 11 6.5 9.5V8.5C6.5 8.12 6.38 8 6 8S5.5 8.12 5.5 8.5V9.5C5.5 11 5 11.5 3.5 11.5H2.5C2.12 11.5 2 11.63 2 12S2.12 12.5 2.5 12.5H3.5C5 12.5 5.5 13 5.5 14.5V15.5C5.5 15.88 5.62 16 6 16" })
      }
    )
  ] });
});
export {
  IconBrandN8n
};
