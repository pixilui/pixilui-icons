/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hospital{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hospital *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hospital .b{animation:pxi-hospital-b .95s}@keyframes pxi-hospital-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.06,.78)}24%{transform:scale(1.06,.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.96,1.07)}62%{transform:scale(1.01,.98)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hospital .s{animation:pxi-hospital-s .95s}@keyframes pxi-hospital-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.6px) rotate(0deg) scale(.7)}24%{transform:translateY(2.6px) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-.7px) rotate(180deg) scale(1.4)}72%{transform:rotate(180deg) scale(.97)}88%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-hospital .b{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHospital = forwardRef(function IconHospital2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hospital", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hospital ${className}` : "pxi pxi-hospital",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.5 21.25V6.5A3.75 3.75 0 0 1 8.25 2.75H15.75A3.75 3.75 0 0 1 19.5 6.5V21.25" }),
            /* @__PURE__ */ jsx("path", { d: "M9.25 21.25V17.25A1.5 1.5 0 0 1 10.75 15.75H13.25A1.5 1.5 0 0 1 14.75 17.25V21.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M2.5 21.25H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 6L12 11.5M9.25 8.75L14.75 8.75" })
        ]
      }
    )
  ] });
});
export {
  IconHospital
};
