/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-contrast{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-contrast *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contrast .h{animation:pxi-contrast-h .95s}@keyframes pxi-contrast-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(-1,1)}48%{transform:scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(1.04,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contrast .r{animation:pxi-contrast-r .95s}@keyframes pxi-contrast-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(5deg)}86%{transform:none}}}.pxi-contrast .h{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconContrast = forwardRef(function IconContrast2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-contrast", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-contrast ${className}` : "pxi pxi-contrast",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 6.25V17.75" }),
            /* @__PURE__ */ jsx("path", { d: "M12 6.25A5.75 5.75 0 0 1 12 17.75M12 9H16.9M12 12H17.75M12 15H16.9" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconContrast
};
