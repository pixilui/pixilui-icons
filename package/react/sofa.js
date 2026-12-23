/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sofa{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sofa *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sofa .s{animation:pxi-sofa-s .95s}@keyframes pxi-sofa-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(1.09,.7)}32%{transform:scale(1.09,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.96,1.1)}70%{transform:scale(1.01,.98)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sofa .b{animation:pxi-sofa-b .95s}@keyframes pxi-sofa-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(3.4px) scale(1.05,.9)}32%{transform:translateY(3.4px) scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1.6px)}70%{transform:translateY(.3px)}84%{transform:none}}}.pxi-sofa .s{transform-box:view-box;transform-origin:12px 18.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSofa = forwardRef(function IconSofa2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sofa", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sofa ${className}` : "pxi pxi-sofa",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.75 9.25V8.25A3.25 3.25 0 0 1 8 5H16A3.25 3.25 0 0 1 19.25 8.25V9.25" }),
            /* @__PURE__ */ jsx("path", { d: "M12 5V12.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M6.25 15V11.4A2.1 2.1 0 1 0 3 13.2V15.75A2.5 2.5 0 0 0 5.5 18.25H18.5A2.5 2.5 0 0 0 21 15.75V13.2A2.1 2.1 0 1 0 17.75 11.4V15Z" }),
          /* @__PURE__ */ jsx("path", { d: "M6 18.25V20M18 18.25V20" })
        ]
      }
    )
  ] });
});
export {
  IconSofa
};
