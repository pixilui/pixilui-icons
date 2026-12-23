/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-package-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-package-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-add .b{animation:pxi-package-add-b .95s}@keyframes pxi-package-add-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.08,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-3.4px) rotate(-5deg) scale(.97,1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.8px) rotate(0deg) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-.4px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-add .s{animation:pxi-package-add-s .95s}@keyframes pxi-package-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}48%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(8deg) scale(1.3)}92%{transform:scale(.98)}}}.pxi-package-add .b{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPackageAdd = forwardRef(function IconPackageAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-package-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-package-add ${className}` : "pxi pxi-package-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 21.2L4.32 17.46A1.6 1.6 0 0 1 3.5 16.06L3.5 7.94A1.6 1.6 0 0 1 4.32 6.54L11.22 2.69A1.6 1.6 0 0 1 12.78 2.69L19.68 6.54A1.6 1.6 0 0 1 20.5 7.94L20.5 11" }),
            /* @__PURE__ */ jsx("path", { d: "M3.9 7.2L12 11.75L20.1 7.2M12 11.75V15" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.75 14.9L17.75 21.1M14.65 18L20.85 18" })
        ]
      }
    )
  ] });
});
export {
  IconPackageAdd
};
