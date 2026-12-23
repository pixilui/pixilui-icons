/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-feather{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-feather *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-feather .f{animation:pxi-feather-f 1.4s}@keyframes pxi-feather-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(4px);opacity:0}13%,16%{transform:translate(1px,-5px) rotate(30deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{opacity:1}40%{transform:translate(-2px,-2px) rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(1.6px,0) rotate(17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translate(-.6px,.3px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}}.pxi-feather .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFeather = forwardRef(function IconFeather2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-feather", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-feather ${className}` : "pxi pxi-feather",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M19.4 4.6A6.2 6.2 0 0 0 10.6 4.6L5.25 10V18.75H14L19.4 13.4A6.2 6.2 0 0 0 19.4 4.6Z" }),
          /* @__PURE__ */ jsx("path", { d: "M2.75 21.25L15.75 8.25M9.5 14.5H17.5" })
        ] })
      }
    )
  ] });
});
export {
  IconFeather
};
