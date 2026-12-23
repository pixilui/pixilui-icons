/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-filing-cabinet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-filing-cabinet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-filing-cabinet .a{animation:pxi-filing-cabinet-a 1s}@keyframes pxi-filing-cabinet-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.4px) scale(1.2,1.12)}28%{transform:translateY(2.4px) scale(1.2,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:none}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-filing-cabinet .b{animation:pxi-filing-cabinet-b 1s}@keyframes pxi-filing-cabinet-b{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(2px) scale(1.2,1.12)}64%{transform:translateY(2px) scale(1.2,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:none}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-filing-cabinet .c{animation:pxi-filing-cabinet-c 1s}@keyframes pxi-filing-cabinet-c{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{transform:translateY(-.9px) scale(1.02,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:none}76%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}83%{transform:translateY(-.9px) scale(1.02,.97)}96%{transform:none}}}.pxi-filing-cabinet .c{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFilingCabinet = forwardRef(function IconFilingCabinet2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-filing-cabinet", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-filing-cabinet ${className}` : "pxi pxi-filing-cabinet",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.75 6.5A4 4 0 0 1 7.75 2.5L16.25 2.5A4 4 0 0 1 20.25 6.5L20.25 17.5A4 4 0 0 1 16.25 21.5L7.75 21.5A4 4 0 0 1 3.75 17.5Z" }),
          /* @__PURE__ */ jsx("path", { d: "M3.75 12H20.25" }),
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M9.5 7.25H14.5" }) }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M9.5 16.75H14.5" }) })
        ] })
      }
    )
  ] });
});
export {
  IconFilingCabinet
};
