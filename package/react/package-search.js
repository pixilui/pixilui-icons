/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-package-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-package-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-search .l{animation:pxi-package-search-l 1.1s}@keyframes pxi-package-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-9px,.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(-10px,-9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(0,-10px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translate(.5px,.6px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-search .b{animation:pxi-package-search-b 1.1s}@keyframes pxi-package-search-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-3deg) scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(3deg) scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-package-search .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPackageSearch = forwardRef(function IconPackageSearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-package-search", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-package-search ${className}` : "pxi pxi-package-search",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 21.2L4.32 17.46A1.6 1.6 0 0 1 3.5 16.06L3.5 7.94A1.6 1.6 0 0 1 4.32 6.54L11.22 2.69A1.6 1.6 0 0 1 12.78 2.69L19.68 6.54A1.6 1.6 0 0 1 20.5 7.94L20.5 11" }),
            /* @__PURE__ */ jsx("path", { d: "M3.9 7.2L12 11.75L20.1 7.2M12 11.75V15" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M13.3 16.6a3.3 3.3 0 1 1 6.6 0a3.3 3.3 0 1 1 -6.6 0ZM18.98 18.98L21.38 21.38" })
        ]
      }
    )
  ] });
});
export {
  IconPackageSearch
};
