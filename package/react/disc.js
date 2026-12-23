/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-disc{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-disc *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-disc .d{animation:pxi-disc-d 1.1s}@keyframes pxi-disc-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-20deg) scale(.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(380deg) scale(1.08,.98);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(356deg)}95%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-disc .s{animation:pxi-disc-s 1.1s}@keyframes pxi-disc-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.12)}88%{transform:none}}}.pxi-disc .d{transform-box:view-box;transform-origin:12px 12px}.pxi-disc .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDisc = forwardRef(function IconDisc2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-disc", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-disc ${className}` : "pxi pxi-disc",
        children: /* @__PURE__ */ jsxs("g", { className: "d", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M9.6 12a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 6A6 6 0 0 1 18 12M12 18A6 6 0 0 1 6 12" })
        ] })
      }
    )
  ] });
});
export {
  IconDisc
};
