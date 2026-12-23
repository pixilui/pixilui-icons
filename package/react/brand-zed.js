/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-zed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-zed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-zed .w{animation:pxi-brand-zed-w 1.05s}@keyframes pxi-brand-zed-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(24deg)}54%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-brand-zed .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-zed path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-zed path{fill:#084CCF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandZed = forwardRef(function IconBrandZed2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-zed", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-zed ${className}` : "pxi pxi-brand-zed",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M3.88 3.25A.62 .62 0 0 0 3.25 3.88V17.62H2V3.88A1.88 1.88 0 0 1 3.88 2H20.62C21.46 2 21.87 3.01 21.28 3.6L10.97 13.92H13.88V12.62H15.12V14.23A.94 .94 0 0 1 14.19 15.16H9.72L7.57 17.31H17.31V9.5H18.56V17.31A1.25 1.25 0 0 1 17.31 18.56H6.32L4.13 20.75H20.12A.62 .62 0 0 0 20.75 20.12V6.38H22V20.12A1.88 1.88 0 0 1 20.12 22H3.38C2.54 22 2.13 20.99 2.72 20.4L12.99 10.12H10.12V11.38H8.88V9.81A.94 .94 0 0 1 9.81 8.88H14.24L16.43 6.69H6.69V14.5H5.44V6.69A1.25 1.25 0 0 1 6.69 5.44H17.68L19.86 3.25Z" })
      }
    )
  ] });
});
export {
  IconBrandZed
};
