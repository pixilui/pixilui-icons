/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bandage{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bandage *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bandage .b{animation:pxi-bandage-b .95s}@keyframes pxi-bandage-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-52deg) scale(1.1)}28%{transform:rotate(-52deg) scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(8deg) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(-3deg) scale(1.05)}78%{transform:none}}}.pxi-bandage .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBandage = forwardRef(function IconBandage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bandage", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bandage ${className}` : "pxi pxi-bandage",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.58 19.07A3.75 3.75 0 0 1 4.58 13.77L13.77 4.58A3.75 3.75 0 0 1 19.07 4.58L19.42 4.93A3.75 3.75 0 0 1 19.42 10.23L10.23 19.42A3.75 3.75 0 0 1 4.93 19.42Z" }),
          /* @__PURE__ */ jsx("path", { d: "M6.7 11.65L12.35 17.3M11.65 6.7L17.3 12.35" }),
          /* @__PURE__ */ jsx("path", { d: "M11.7 10.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 10.5L12.01 10.5M11.7 13.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 13.5L12.01 13.5M10.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.5 12L10.51 12M13.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM13.5 12L13.51 12" })
        ] })
      }
    )
  ] });
});
export {
  IconBandage
};
