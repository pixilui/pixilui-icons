/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-instagram{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-instagram *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-instagram .f{animation:pxi-brand-instagram-f 1s}@keyframes pxi-brand-instagram-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-instagram .l{animation:pxi-brand-instagram-l 1s}@keyframes pxi-brand-instagram-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.06)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-instagram .d{animation:pxi-brand-instagram-d 1s}@keyframes pxi-brand-instagram-d{0%,42%{opacity:1;animation-timing-function:steps(1)}48%{opacity:0;animation-timing-function:steps(1)}54%{opacity:1;animation-timing-function:steps(1)}60%{opacity:0;animation-timing-function:steps(1)}66%{transform:scale(1.5);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:scale(1);opacity:1}}}.pxi-brand-instagram .f{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-instagram .l{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-instagram path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-instagram path{fill:#FF0069}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandInstagram = forwardRef(function IconBrandInstagram2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-instagram", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-instagram ${className}` : "pxi pxi-brand-instagram",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M7.858 2.07C6.794 2.12 6.068 2.29 5.433 2.539A4.917 4.917 0 0 0 3.663 3.696A4.917 4.917 0 0 0 2.513 5.468C2.268 6.105 2.1 6.833 2.053 7.897S1.996 9.303 2.001 12.019S2.018 15.075 2.07 16.142C2.121 17.206 2.29 17.933 2.539 18.568C2.796 19.225 3.139 19.782 3.696 20.337A4.917 4.917 0 0 0 5.47 21.487C6.106 21.733 6.833 21.9 7.897 21.947C8.963 21.993 9.305 22.004 12.02 21.999S15.077 21.982 16.142 21.931C17.209 21.881 17.932 21.71 18.568 21.462A4.917 4.917 0 0 0 20.337 20.305A4.917 4.917 0 0 0 21.487 18.531C21.733 17.895 21.9 17.168 21.946 16.104C21.992 15.038 22.004 14.696 21.998 11.981C21.993 9.266 21.982 8.925 21.931 7.858C21.881 6.792 21.711 6.068 21.461 5.433A4.917 4.917 0 0 0 20.305 3.663A4.917 4.917 0 0 0 18.532 2.513C17.895 2.268 17.168 2.1 16.103 2.055C15.039 2.007 14.697 1.995 11.981 2S8.925 2.018 7.858 2.07M7.975 20.148C7 20.106 6.471 19.943 6.118 19.808A3.083 3.083 0 0 1 4.967 19.062A3.083 3.083 0 0 1 4.217 17.913C4.079 17.561 3.914 17.032 3.869 16.057C3.819 15.003 3.809 14.687 3.803 12.017C3.798 9.347 3.808 9.031 3.853 7.977C3.895 7.003 4.058 6.473 4.193 6.12C4.373 5.652 4.591 5.32 4.939 4.968A3.083 3.083 0 0 1 6.088 4.218C6.441 4.081 6.969 3.917 7.944 3.871C8.998 3.821 9.314 3.811 11.984 3.804C14.653 3.799 14.97 3.809 16.026 3.856C16.999 3.897 17.529 4.059 17.882 4.196C18.348 4.376 18.682 4.592 19.033 4.942S19.601 5.622 19.783 6.09C19.921 6.442 20.085 6.97 20.131 7.946C20.181 9 20.193 9.317 20.198 11.986C20.202 14.655 20.193 14.972 20.147 16.026C20.104 17.001 19.943 17.53 19.807 17.884C19.627 18.351 19.409 18.684 19.06 19.034A3.083 3.083 0 0 1 17.912 19.784C17.56 19.922 17.03 20.086 16.057 20.132C15.002 20.182 14.686 20.192 12.015 20.198S9.03 20.193 7.975 20.148" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M16.128 6.655A1.2 1.2 0 1 0 17.325 5.453A1.2 1.2 0 0 0 16.128 6.655" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6.866 12.01A5.134 5.134 0 1 0 17.135 11.99A5.135 5.135 0 0 0 6.866 12.01M8.667 12.007A3.333 3.333 0 1 1 12.007 15.333A3.333 3.333 0 0 1 8.667 12.007" })
        ]
      }
    )
  ] });
});
export {
  IconBrandInstagram
};
