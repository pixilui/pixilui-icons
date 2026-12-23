/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-guardrail{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-guardrail *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-guardrail .p{animation:pxi-guardrail-tip .55s}@keyframes pxi-guardrail-tip{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-10deg)}70%{transform:rotate(4deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-guardrail .c{animation:pxi-redraw .6s linear}[data-state=passed] .pxi-guardrail .o{animation:pxi-draw .55s cubic-bezier(.23,1,.32,1) both}[data-state=passed] .pxi-guardrail .c{animation:pxi-draw .3s cubic-bezier(.23,1,.32,1) .3s both}[data-state=passed] .pxi-guardrail .p{animation:pxi-pop .6s cubic-bezier(.34,1.56,.64,1)}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}@keyframes pxi-pop{from{transform:scale(.6)}}}.pxi-guardrail .o,.pxi-guardrail .c{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGuardrail = forwardRef(function IconGuardrail2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-guardrail", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-guardrail ${className}` : "pxi pxi-guardrail",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { className: "o", pathLength: "1", d: "M12 2.4C12.35 2.4 12.7 2.47 13 2.6L18.4 4.75A2.25 2.25 0 0 1 19.8 6.85V11.5C19.8 16.3 16.9 19.5 13 21.3A2.3 2.3 0 0 1 11 21.3C7.1 19.5 4.2 16.3 4.2 11.5V6.85A2.25 2.25 0 0 1 5.6 4.75L11 2.6C11.3 2.47 11.65 2.4 12 2.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M8.4 11.9L10.64 14.14A0.5 0.5 0 0 0 11.35 14.12L15.8 9.4" })
        ] })
      }
    )
  ] });
});
export {
  IconGuardrail
};
