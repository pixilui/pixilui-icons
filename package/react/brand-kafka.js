/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-kafka{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-kafka *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-kafka .w{animation:pxi-brand-kafka-w 1.05s}@keyframes pxi-brand-kafka-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-.8px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(.8px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-brand-kafka .w{transform-box:view-box;transform-origin:9px 12px}.pxi-brand-kafka path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandKafka = forwardRef(function IconBrandKafka2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-kafka", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-kafka ${className}` : "pxi pxi-brand-kafka",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M10.09 3.78A1.19 1.19 0 0 0 8.39 3.78H8.38A1.23 1.23 0 0 0 8.03 4.65C8.03 4.99 8.16 5.3 8.38 5.51L8.39 5.52C8.6 5.74 8.9 5.88 9.24 5.88C9.57 5.88 9.87 5.74 10.09 5.52L10.09 5.51C10.31 5.3 10.44 4.99 10.44 4.65C10.44 4.31 10.31 4 10.09 3.78ZM9.24 20.58C9.57 20.58 9.87 20.44 10.09 20.22L10.09 20.22C10.31 20 10.44 19.69 10.44 19.35C10.44 19.01 10.31 18.7 10.09 18.48H10.09A1.18 1.18 0 0 0 9.24 18.12A1.17 1.17 0 0 0 8.39 18.48H8.38C8.16 18.7 8.03 19.01 8.03 19.35C8.03 19.69 8.16 20 8.38 20.22L8.39 20.22C8.6 20.44 8.9 20.58 9.24 20.58M15.81 16.86C16.11 16.78 16.38 16.59 16.55 16.29L16.57 16.25A1.23 1.23 0 0 0 16.66 15.36A1.21 1.21 0 0 0 16.1 14.61L16.08 14.6A1.19 1.19 0 0 0 15.19 14.49C14.89 14.57 14.62 14.77 14.45 15.06C14.28 15.35 14.25 15.69 14.33 15.99C14.41 16.3 14.6 16.57 14.89 16.74H14.89C15.18 16.91 15.51 16.94 15.81 16.86M10.47 10.74A1.73 1.73 0 0 0 9.24 10.22C8.75 10.22 8.32 10.42 8 10.74C7.69 11.06 7.49 11.51 7.49 12S7.69 12.94 8 13.26A1.73 1.73 0 0 0 10.47 13.26C10.79 12.94 10.98 12.49 10.98 12S10.79 11.06 10.47 10.74M9.78 8.65C10.48 8.77 11.11 9.11 11.59 9.6H11.6C11.67 9.68 11.75 9.77 11.82 9.85L13.02 9.14A2.67 2.67 0 0 1 12.98 7.64A2.62 2.62 0 0 1 14.2 6.03L14.22 6.02A2.55 2.55 0 0 1 16.17 5.76C16.81 5.94 17.39 6.37 17.75 7V7C18.11 7.63 18.18 8.36 18.01 9.01A2.62 2.62 0 0 1 16.8 10.61L16.64 10.71H16.62A2.58 2.58 0 0 1 14.82 10.88A2.61 2.61 0 0 1 13.56 10.09L12.36 10.8A3.47 3.47 0 0 1 12.36 13.2L13.56 13.9C13.91 13.51 14.34 13.25 14.82 13.12A2.53 2.53 0 0 1 16.8 13.38L16.84 13.4V13.4A2.64 2.64 0 0 1 18.01 14.99A2.68 2.68 0 0 1 17.75 17L17.73 17.04L17.73 17.04A2.62 2.62 0 0 1 16.17 18.23A2.58 2.58 0 0 1 14.2 17.97V17.96A2.63 2.63 0 0 1 12.98 16.36A2.67 2.67 0 0 1 13.02 14.85L11.82 14.15A3.33 3.33 0 0 1 11.6 14.39L11.59 14.4A3.28 3.28 0 0 1 9.78 15.34V16.76A2.58 2.58 0 0 1 11.08 17.48L11.08 17.48C11.55 17.96 11.84 18.62 11.84 19.35C11.84 20.08 11.55 20.74 11.08 21.22L11.08 21.22A2.58 2.58 0 0 1 9.24 22A2.58 2.58 0 0 1 7.4 21.23H7.4V21.22A2.67 2.67 0 0 1 6.63 19.35C6.63 18.62 6.92 17.96 7.4 17.48V17.48H7.4A2.58 2.58 0 0 1 8.7 16.76V15.35A3.28 3.28 0 0 1 6.88 14.4L6.88 14.39A3.42 3.42 0 0 1 5.9 12C5.9 11.06 6.28 10.22 6.88 9.6H6.88A3.29 3.29 0 0 1 8.7 8.65V7.24A2.62 2.62 0 0 1 7.4 6.52H7.4V6.52A2.67 2.67 0 0 1 6.63 4.65C6.63 3.92 6.92 3.26 7.4 2.78L7.4 2.78A2.57 2.57 0 0 1 9.24 2C9.95 2 10.6 2.3 11.08 2.78V2.78H11.08C11.55 3.26 11.84 3.92 11.84 4.65C11.84 5.38 11.55 6.04 11.08 6.52L11.08 6.52A2.62 2.62 0 0 1 9.78 7.24ZM16.55 7.71L16.54 7.69A1.21 1.21 0 0 0 15.81 7.14A1.19 1.19 0 0 0 14.89 7.26H14.89C14.6 7.43 14.41 7.7 14.33 8.01C14.25 8.31 14.28 8.65 14.45 8.94L14.46 8.95C14.62 9.24 14.89 9.43 15.18 9.51C15.48 9.59 15.81 9.56 16.1 9.39L16.12 9.38A1.23 1.23 0 0 0 16.66 8.64A1.25 1.25 0 0 0 16.55 7.71" })
      }
    )
  ] });
});
export {
  IconBrandKafka
};
