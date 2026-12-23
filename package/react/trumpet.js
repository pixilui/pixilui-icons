/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-trumpet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-trumpet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trumpet .t{animation:pxi-trumpet-t 1.05s}@keyframes pxi-trumpet-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(-.6px) rotate(-14deg) scale(1.02)}60%{transform:translateY(-.4px) rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(2deg)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trumpet .k{animation:pxi-trumpet-k .34s calc(var(--i)*120ms)}@keyframes pxi-trumpet-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(1.8px) scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0) scale(1)}}}.pxi-trumpet .t{transform-box:view-box;transform-origin:6px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTrumpet = forwardRef(function IconTrumpet2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-trumpet", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-trumpet ${className}` : "pxi pxi-trumpet",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 8V13M2.25 10.5H14.5C17.25 10.5 19 8.5 21.5 5.5V15.5C19 12.5 17.25 10.5 14.5 10.5" }),
          /* @__PURE__ */ jsx("path", { d: "M5.75 10.5V15.25A2.25 2.25 0 0 0 8 17.5H12.25A2.25 2.25 0 0 0 14.5 15.25V10.5" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0" }, d: "M7.5 10.5L7.5 7" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1" }, d: "M10.1 10.5L10.1 7" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "2" }, d: "M12.7 10.5L12.7 7" })
        ] })
      }
    )
  ] });
});
export {
  IconTrumpet
};
