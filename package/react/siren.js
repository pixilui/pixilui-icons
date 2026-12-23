/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-siren{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-siren *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-siren .b{animation:pxi-siren-b .95s}@keyframes pxi-siren-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(5.6px) scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateX(0) scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(5.6px) scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-siren .r{animation:pxi-siren-r .88s calc(var(--i)*70ms)}@keyframes pxi-siren-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:0}13%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}21%{opacity:1}36%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{stroke-dashoffset:-1;opacity:1}49%,56%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}57%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-siren .d{animation:pxi-siren-d .95s}@keyframes pxi-siren-d{0%{animation-timing-function:ease-in-out}18%{transform:scale(1.02,.97);animation-timing-function:ease-in-out}34%{transform:scale(.99,1.03);animation-timing-function:ease-in-out}52%{transform:scale(1.02,.97);animation-timing-function:ease-in-out}70%{transform:scale(.99,1.02);animation-timing-function:ease-in-out}88%{transform:none}}}.pxi-siren [pathLength]{stroke-dasharray:1}.pxi-siren .d{transform-box:view-box;transform-origin:12px 17.25px}.pxi-siren .b{transform-box:view-box;transform-origin:9.25px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSiren = forwardRef(function IconSiren2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-siren", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-siren ${className}` : "pxi pxi-siren",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "d", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.75 17.25V12.75A6.25 6.25 0 0 1 18.25 12.75V17.25" }),
            /* @__PURE__ */ jsx("path", { className: "b", d: "M9.25 13A2.9 2.9 0 0 1 12 10.1" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M3.5 19.05A1.8 1.8 0 0 1 5.3 17.25L18.7 17.25A1.8 1.8 0 0 1 20.5 19.05L20.5 19.45A1.8 1.8 0 0 1 18.7 21.25L5.3 21.25A1.8 1.8 0 0 1 3.5 19.45Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "0" }, d: "M4.6 6.1L3.25 4.75" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "0.4" }, d: "M12 3.75L12 2" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "0.8" }, d: "M19.4 6.1L20.75 4.75" })
        ]
      }
    )
  ] });
});
export {
  IconSiren
};
