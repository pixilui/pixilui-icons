/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-package-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-package-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-remove .s{animation:pxi-package-remove-s .95s}@keyframes pxi-package-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(2px,1.6px) rotate(-20deg) scale(1.3);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(-1.4px,-1px) rotate(90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(90deg) scale(1.12)}78%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-remove .b{animation:pxi-package-remove-b .95s}@keyframes pxi-package-remove-b{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateX(-3px) rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(.6px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(-1.5deg)}94%{transform:none}}}.pxi-package-remove .b{transform-box:view-box;transform-origin:8px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPackageRemove = forwardRef(function IconPackageRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-package-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-package-remove ${className}` : "pxi pxi-package-remove",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 21.2L4.32 17.46A1.6 1.6 0 0 1 3.5 16.06L3.5 7.94A1.6 1.6 0 0 1 4.32 6.54L11.22 2.69A1.6 1.6 0 0 1 12.78 2.69L19.68 6.54A1.6 1.6 0 0 1 20.5 7.94L20.5 11" }),
            /* @__PURE__ */ jsx("path", { d: "M3.9 7.2L12 11.75L20.1 7.2M12 11.75V15" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.6 15.7L20.4 20.5M20.4 15.7L15.6 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconPackageRemove
};
