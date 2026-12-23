/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-routing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-routing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-routing .a{animation:pxi-pop0 .34s cubic-bezier(.34,1.56,.64,1) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-routing .r{animation:pxi-rdraw .42s cubic-bezier(.23,1,.32,1) .14s both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-routing .b{animation:pxi-pop0 .4s cubic-bezier(.34,1.56,.64,1) .5s both}@keyframes pxi-rdraw{0%{stroke-dashoffset:-1;opacity:0}1%{opacity:1}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-routing .r{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRouting = forwardRef(function IconRouting2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-routing", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-routing ${className}` : "pxi pxi-routing",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.25 18.75A2.75 2.75 0 1 1 20.75 18.75A2.75 2.75 0 1 1 15.25 18.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M12 5.25H15.75A3.38 3.38 0 0 1 15.75 12H8.25A3.38 3.38 0 0 0 8.25 18.75H12" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3.25 5.25A2.75 2.75 0 1 1 8.75 5.25A2.75 2.75 0 1 1 3.25 5.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconRouting
};
