/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-svelte{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-svelte *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-svelte .w{animation:pxi-brand-svelte-w 1.1s}@keyframes pxi-brand-svelte-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-18deg) scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(16deg) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-brand-svelte .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-svelte path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-svelte path{fill:#FF3E00}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandSvelte = forwardRef(function IconBrandSvelte2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-svelte", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-svelte ${className}` : "pxi pxi-brand-svelte",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M10.63 19.6A3.7 3.7 0 0 1 6.66 18.13A3.42 3.42 0 0 1 6.07 15.54A3.33 3.33 0 0 1 6.18 15.11L6.27 14.84L6.51 15.02A6 6 0 0 0 8.33 15.93L8.5 15.98L8.49 16.15A1.04 1.04 0 0 0 8.68 16.84A1.12 1.12 0 0 0 9.87 17.29A1 1 0 0 0 10.16 17.16L14.82 14.19A.97 .97 0 0 0 15.25 13.54A1.03 1.03 0 0 0 15.08 12.76A1.12 1.12 0 0 0 13.88 12.32A1 1 0 0 0 13.6 12.45L11.82 13.58A3.33 3.33 0 0 1 10.87 13.99A3.7 3.7 0 0 1 6.9 12.52A3.42 3.42 0 0 1 6.32 9.93A3.22 3.22 0 0 1 7.77 7.78L12.43 4.81A3.33 3.33 0 0 1 13.37 4.4A3.7 3.7 0 0 1 17.34 5.87A3.42 3.42 0 0 1 17.93 8.46A3.33 3.33 0 0 1 17.82 8.89L17.73 9.16L17.49 8.98A6 6 0 0 0 15.67 8.07L15.49 8.02L15.51 7.85A1.04 1.04 0 0 0 15.32 7.16A1.12 1.12 0 0 0 14.13 6.71A1 1 0 0 0 13.84 6.84L9.18 9.81A.97 .97 0 0 0 8.75 10.46A1.03 1.03 0 0 0 8.92 11.24A1.12 1.12 0 0 0 10.12 11.68A1 1 0 0 0 10.41 11.55L12.18 10.42A3.33 3.33 0 0 1 13.13 10.01A3.7 3.7 0 0 1 17.1 11.48A3.42 3.42 0 0 1 17.68 14.07A3.22 3.22 0 0 1 16.23 16.22L11.57 19.19A3.33 3.33 0 0 1 10.63 19.6M19.26 4.65C17.4 1.99 13.74 1.2 11.08 2.89L6.42 5.86A5.33 5.33 0 0 0 4.01 9.44A5.62 5.62 0 0 0 4.57 13.05A5.33 5.33 0 0 0 3.77 15.05A5.69 5.69 0 0 0 4.74 19.35C6.6 22.01 10.27 22.8 12.92 21.11L17.57 18.14A5.33 5.33 0 0 0 19.99 14.56A5.63 5.63 0 0 0 19.43 10.95A5.33 5.33 0 0 0 20.23 8.95A5.69 5.69 0 0 0 19.26 4.65" })
      }
    )
  ] });
});
export {
  IconBrandSvelte
};
