/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-docker{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-docker *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-docker .w{animation:pxi-brand-docker-w 1.3s}@keyframes pxi-brand-docker-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(1.2px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(-1.4px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(.5px) rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}}.pxi-brand-docker .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-docker path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-docker path{fill:#2496ED}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandDocker = forwardRef(function IconBrandDocker2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-docker", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-docker ${className}` : "pxi pxi-brand-docker",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M19.08 6.17A2.08 2.08 0 0 0 17 8.25A2.08 2.08 0 0 0 14.92 6.17H12V7.83A2.5 2.5 0 0 0 14.5 10.33H15.75V11.58H14.5A3.75 3.75 0 0 1 10.75 7.83V6.17H5.33A3.33 3.33 0 0 0 2 9.5V14.5A3.33 3.33 0 0 0 5.33 17.83H14.5A3.33 3.33 0 0 0 17.83 14.5V10.33H19.5A2.5 2.5 0 0 0 22 7.83V6.17Z" })
      }
    )
  ] });
});
export {
  IconBrandDocker
};
