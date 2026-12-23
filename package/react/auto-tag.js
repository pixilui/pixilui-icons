/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-auto-tag{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-auto-tag *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-tag .t{animation:pxi-auto-tag-t 1.05s}@keyframes pxi-auto-tag-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-tag .s{animation:pxi-auto-tag-s 1.05s}@keyframes pxi-auto-tag-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-46deg) scale(.85);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(70deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(110deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(86deg)}97%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-auto-tag .t{transform-box:view-box;transform-origin:7px 7px}.pxi-auto-tag .s{transform-box:view-box;transform-origin:12.6px 12.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAutoTag = forwardRef(function IconAutoTag2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-auto-tag", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-auto-tag ${className}` : "pxi pxi-auto-tag",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 6.5A3.75 3.75 0 0 1 6.5 2.75H11.84A1.6 1.6 0 0 1 12.97 3.22L20.2 10.45A2.4 2.4 0 0 1 20.2 13.85L13.85 20.2A2.4 2.4 0 0 1 10.45 20.2L3.22 12.97A1.6 1.6 0 0 1 2.75 11.84Z" }),
          /* @__PURE__ */ jsx("path", { d: "M6.7 7a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 7L7.01 7" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12.6 9.3Q13.26 11.94 15.9 12.6Q13.26 13.26 12.6 15.9Q11.94 13.26 9.3 12.6Q11.94 11.94 12.6 9.3Z" })
        ] })
      }
    )
  ] });
});
export {
  IconAutoTag
};
