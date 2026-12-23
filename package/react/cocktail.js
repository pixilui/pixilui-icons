/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cocktail{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cocktail *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cocktail .g{animation:pxi-cocktail-g 1.05s}@keyframes pxi-cocktail-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cocktail .o{animation:pxi-cocktail-o 1.05s}@keyframes pxi-cocktail-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-46deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(3deg)}94%{transform:none}}}.pxi-cocktail .o{transform-box:view-box;transform-origin:11.6px 8.8px}.pxi-cocktail .g{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCocktail = forwardRef(function IconCocktail2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cocktail", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cocktail ${className}` : "pxi pxi-cocktail",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 5H20.5L12 14.25ZM12 14.25V21.25M8 21.25H16" }),
          /* @__PURE__ */ jsxs("g", { className: "o", children: [
            /* @__PURE__ */ jsx("path", { d: "M15.75 2.25L11.3 8.7" }),
            /* @__PURE__ */ jsx("path", { d: "M9.5 9.6a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z" })
          ] })
        ] })
      }
    )
  ] });
});
export {
  IconCocktail
};
