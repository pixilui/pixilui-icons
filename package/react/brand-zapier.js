/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-zapier{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-zapier *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-zapier .w{animation:pxi-brand-zapier-w .85s}@keyframes pxi-brand-zapier-w{0%{animation-timing-function:ease-in-out}8%{transform:translateX(-1px) rotate(-3deg);animation-timing-function:ease-in-out}16%{transform:translateX(1px) rotate(3deg);animation-timing-function:ease-in-out}24%{transform:translateX(-1px) rotate(-3deg);animation-timing-function:ease-in-out}32%{transform:translateX(.8px) rotate(2deg);animation-timing-function:ease-in-out}42%{transform:scale(1.07);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(.99)}84%{transform:none}}}.pxi-brand-zapier .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-zapier path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-zapier path{fill:#FF4F00}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandZapier = forwardRef(function IconBrandZapier2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-zapier", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-zapier ${className}` : "pxi pxi-brand-zapier",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M5.46 2A3.46 3.46 0 0 0 2 5.47V18.53A3.46 3.46 0 0 0 5.46 22H18.53A3.46 3.46 0 0 0 22 18.53V5.47A3.46 3.46 0 0 0 18.53 2ZM14.31 9.3H14.33A.5 .5 0 0 1 14.52 9.33A.5 .5 0 0 1 14.69 9.44A.53 .53 0 0 1 14.83 9.79A.5 .5 0 0 1 14.69 10.16A.5 .5 0 0 1 14.52 10.26A.5 .5 0 0 1 14.33 10.3A.42 .42 0 0 1 14.13 10.26A.5 .5 0 0 1 13.86 9.99A.5 .5 0 0 1 13.83 9.8A.5 .5 0 0 1 13.97 9.44A.5 .5 0 0 1 14.31 9.3M16.68 10.61Q16.72 10.62 16.76 10.61C17.03 10.61 17.3 10.67 17.54 10.8C17.74 10.92 17.9 11.09 18 11.3C18.11 11.54 18.16 11.79 18.16 12.04V12.21A1.67 1.67 0 0 1 18.16 12.39H16.08C16.08 12.58 16.14 12.76 16.25 12.92A.65 .65 0 0 0 16.78 13.14A.58 .58 0 0 0 17.19 13.03A.53 .53 0 0 0 17.38 12.77L18.14 12.98A1.17 1.17 0 0 1 17.91 13.43C17.79 13.56 17.64 13.66 17.47 13.72A1.83 1.83 0 0 1 16.78 13.84A1.58 1.58 0 0 1 15.94 13.63A1.33 1.33 0 0 1 15.39 13.05A1.83 1.83 0 0 1 15.2 12.18A1.62 1.62 0 0 1 15.6 11.02A1.58 1.58 0 0 1 16.68 10.61M8.68 10.63C8.81 10.63 8.95 10.65 9.08 10.7C9.25 10.75 9.41 10.84 9.55 10.96C9.76 11.21 9.87 11.53 9.85 11.86V13.76H9.11L9.02 13.17H8.96Q8.88 13.37 8.74 13.53A.92 .92 0 0 1 8.43 13.75A.83 .83 0 0 1 8.05 13.82A1.11 1.11 0 0 1 7.33 13.6A.81 .81 0 0 1 7.05 12.94A.83 .83 0 0 1 7.12 12.58A.83 .83 0 0 1 7.32 12.27A1.23 1.23 0 0 1 8.19 12.02H8.98V11.87A.58 .58 0 0 0 8.87 11.49A.46 .46 0 0 0 8.5 11.36A.58 .58 0 0 0 8.19 11.44A.4 .4 0 0 0 8.03 11.65L7.2 11.53A1.05 1.05 0 0 1 7.41 11.06C7.53 10.91 7.68 10.81 7.86 10.74C8.08 10.67 8.31 10.63 8.54 10.64Q8.61 10.63 8.68 10.63M12.33 10.64C12.48 10.64 12.62 10.67 12.75 10.73C12.9 10.8 13.04 10.91 13.13 11.04C13.35 11.4 13.45 11.8 13.43 12.21A2.11 2.11 0 0 1 13.13 13.42A.96 .96 0 0 1 12.29 13.85C12.12 13.85 11.96 13.81 11.81 13.74A.88 .88 0 0 1 11.41 13.36A1.08 1.08 0 0 1 11.31 13.16H11.27L11.28 14.65H10.39V10.72H11.15L11.24 11.39H11.29C11.35 11.22 11.44 11.06 11.57 10.93A.94 .94 0 0 1 12.27 10.64H12.33ZM18.63 10.71H19.38L19.48 11.38H19.52A1.17 1.17 0 0 1 19.72 10.97A.67 .67 0 0 1 19.98 10.77A.67 .67 0 0 1 20.3 10.71H20.5V11.58H20.16A.55 .55 0 0 0 19.9 11.59A.5 .5 0 0 0 19.68 11.72A.55 .55 0 0 0 19.53 11.94A.58 .58 0 0 0 19.51 12.2V13.76H18.63ZM4.03 10.71H6.75V11.46L5.11 12.92L5.14 13.01H6.78L6.82 13.76H4V13.01L5.61 11.55L5.57 11.45H4.03ZM13.88 10.71H14.76V13.76H13.88ZM16.75 11.28L16.77 11.29A.58 .58 0 0 0 16.47 11.33A.63 .63 0 0 0 16.23 11.5C16.14 11.63 16.09 11.78 16.08 11.93H17.36C17.34 11.5 17.15 11.28 16.75 11.28ZM11.98 11.41C11.96 11.41 11.94 11.41 11.92 11.42A.67 .67 0 0 0 11.66 11.46A.62 .62 0 0 0 11.44 11.62A.85 .85 0 0 0 11.27 12.2V12.25C11.26 12.47 11.32 12.67 11.44 12.84A.53 .53 0 0 0 11.65 13.01A.53 .53 0 0 0 11.92 13.06A.53 .53 0 0 0 12.4 12.84C12.51 12.65 12.57 12.44 12.55 12.22A1 1 0 0 0 12.4 11.63A.57 .57 0 0 0 11.98 11.41M8.23 12.47A.38 .38 0 0 0 8 12.55A.31 .31 0 0 0 7.91 12.78Q7.91 12.85 7.93 12.91A.33 .33 0 0 0 8 13.02A.48 .48 0 0 0 8.33 13.12V13.12A.72 .72 0 0 0 8.8 12.97A.47 .47 0 0 0 8.98 12.59V12.47Z" })
      }
    )
  ] });
});
export {
  IconBrandZapier
};
