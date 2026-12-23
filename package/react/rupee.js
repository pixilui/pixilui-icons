/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rupee{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rupee *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rupee .c{animation:pxi-rupee-c .95s}@keyframes pxi-rupee-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.05,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateY(-1.6px) scale(.05,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-1.6px) scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(-.6px) scale(.05,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(.6px) scale(1.06,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}}.pxi-rupee .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRupee = forwardRef(function IconRupee2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rupee", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-rupee ${className}` : "pxi pxi-rupee",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M8.75 7.5H15.25M8.75 10.4H15.25M8.75 7.5H10.75A2.9 2.9 0 0 1 10.75 13.3H8.75L13.25 17" })
        ] })
      }
    )
  ] });
});
export {
  IconRupee
};
