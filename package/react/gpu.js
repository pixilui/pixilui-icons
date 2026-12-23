/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gpu{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gpu *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gpu .f{animation:pxi-gpu-f .95s}@keyframes pxi-gpu-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:rotate(240deg);animation-timing-function:linear}58%{transform:rotate(480deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:rotate(720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gpu .c{animation:pxi-gpu-c .95s}@keyframes pxi-gpu-c{0%,26%{transform:none;animation-timing-function:ease-in-out}32%{transform:translateY(-.5px);animation-timing-function:ease-in-out}38%{transform:translateY(.4px);animation-timing-function:ease-in-out}44%{transform:translateY(-.5px);animation-timing-function:ease-in-out}50%{transform:translateY(.4px);animation-timing-function:ease-in-out}56%{transform:translateY(-.4px);animation-timing-function:ease-in-out}64%{transform:translateY(.2px);animation-timing-function:ease-in-out}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gpu .v{animation:pxi-gpu-v .95s}@keyframes pxi-gpu-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.25,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}}.pxi-gpu .f{transform-box:view-box;transform-origin:9px 11.25px}.pxi-gpu .v{transform-box:view-box;transform-origin:18.25px 11.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGpu = forwardRef(function IconGpu2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gpu", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gpu ${className}` : "pxi pxi-gpu",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 8.25A3 3 0 0 1 5.25 5.25L18.75 5.25A3 3 0 0 1 21.75 8.25L21.75 14.25A3 3 0 0 1 18.75 17.25L5.25 17.25A3 3 0 0 1 2.25 14.25ZM5.75 17.25V20M9.75 17.25V20" }),
          /* @__PURE__ */ jsx("path", { d: "M5.25 11.25a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z" }),
          /* @__PURE__ */ jsx("g", { className: "f", children: /* @__PURE__ */ jsx("path", { d: "M9 11.25C8.5 10 8.9 8.8 10.2 8.35M9 11.25C10.33 11.44 11.17 12.39 10.91 13.74M9 11.25C8.17 12.31 6.93 12.56 5.89 11.66" }) }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M16 9.25H18.25M16 13.25H18.25" })
        ] })
      }
    )
  ] });
});
export {
  IconGpu
};
