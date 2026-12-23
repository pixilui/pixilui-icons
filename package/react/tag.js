/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tag{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tag *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tag .t{animation:pxi-tag-t .95s}@keyframes pxi-tag-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(19deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(1.6deg)}}}.pxi-tag .t{transform-box:view-box;transform-origin:7.75px 7.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTag = forwardRef(function IconTag2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tag", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tag ${className}` : "pxi pxi-tag",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 6.5A3.75 3.75 0 0 1 6.5 2.75L11.84 2.75A1.6 1.6 0 0 1 12.97 3.22L20.2 10.45A2.4 2.4 0 0 1 20.2 13.85L13.85 20.2A2.4 2.4 0 0 1 10.45 20.2L3.22 12.97A1.6 1.6 0 0 1 2.75 11.84Z" }),
          /* @__PURE__ */ jsx("path", { d: "M7.45 7.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.75 7.75L7.76 7.75" })
        ] })
      }
    )
  ] });
});
export {
  IconTag
};
