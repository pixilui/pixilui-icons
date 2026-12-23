/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-linkedin{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-linkedin *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-linkedin .w{animation:pxi-brand-linkedin-w 1s}@keyframes pxi-brand-linkedin-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:rotate(13deg)}34%{transform:rotate(13deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}70%{transform:rotate(0deg)}100%{transform:rotate(0deg)}}}.pxi-brand-linkedin .w{transform-box:view-box;transform-origin:22px 22px}.pxi-brand-linkedin path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-linkedin path{fill:#0A66C2}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandLinkedin = forwardRef(function IconBrandLinkedin2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-linkedin", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-linkedin ${className}` : "pxi pxi-brand-linkedin",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M19.04 19.04H16.08V14.4C16.08 13.3 16.05 11.87 14.53 11.87C12.99 11.87 12.75 13.08 12.75 14.32V19.04H9.79V9.5H12.64V10.8H12.68C13.07 10.05 14.04 9.26 15.48 9.26C18.48 9.26 19.04 11.23 19.04 13.81V19.04ZM6.45 8.19A1.72 1.72 0 0 1 4.73 6.47A1.72 1.72 0 1 1 6.45 8.19M7.93 19.04H4.96V9.5H7.93ZM20.52 2H3.48C2.66 2 2 2.65 2 3.44V20.56C2 21.36 2.66 22 3.48 22H20.52C21.33 22 22 21.36 22 20.56V3.44C22 2.65 21.33 2 20.52 2Z" })
      }
    )
  ] });
});
export {
  IconBrandLinkedin
};
