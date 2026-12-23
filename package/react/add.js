/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-add .r{animation:pxi-add-spin .5s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-add-spin{to{transform:rotate(90deg)}}.pxi-add .r{transition:rotate .4s cubic-bezier(.34,1.56,.64,1)}}[aria-expanded=true] .pxi-add .r{rotate:45deg}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAdd = forwardRef(function IconAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-add ${className}` : "pxi pxi-add",
        children: /* @__PURE__ */ jsx("path", { className: "r", d: "M12 4.25L12 19.75M4.25 12L19.75 12" })
      }
    )
  ] });
});
export {
  IconAdd
};
