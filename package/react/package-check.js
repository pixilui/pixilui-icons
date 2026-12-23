/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-package-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-package-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-check .b{animation:pxi-package-check-b .95s}@keyframes pxi-package-check-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.06,1)}24%{transform:scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.06,1)}64%{transform:scale(.98,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-check .k{animation:pxi-package-check-k .95s}@keyframes pxi-package-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,48%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}49%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-package-check [pathLength]{stroke-dasharray:1}.pxi-package-check .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPackageCheck = forwardRef(function IconPackageCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-package-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-package-check ${className}` : "pxi pxi-package-check",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 21.2L4.32 17.46A1.6 1.6 0 0 1 3.5 16.06L3.5 7.94A1.6 1.6 0 0 1 4.32 6.54L11.22 2.69A1.6 1.6 0 0 1 12.78 2.69L19.68 6.54A1.6 1.6 0 0 1 20.5 7.94L20.5 11" }),
            /* @__PURE__ */ jsx("path", { d: "M3.9 7.2L12 11.75L20.1 7.2M12 11.75V15" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M14.18 18.09L16.34 20.17A0.4 0.4 0 0 0 16.92 20.13L21.02 15.14" })
        ]
      }
    )
  ] });
});
export {
  IconPackageCheck
};
