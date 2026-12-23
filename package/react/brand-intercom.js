/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-intercom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-intercom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-intercom .w{animation:pxi-brand-intercom-w 1s}@keyframes pxi-brand-intercom-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.6px) rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-1.4px) rotate(-4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(1px) rotate(3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.3px)}92%{transform:none}}}.pxi-brand-intercom .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-intercom path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-intercom path{fill:#6AFDEF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandIntercom = forwardRef(function IconBrandIntercom2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-intercom", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-intercom ${className}` : "pxi pxi-brand-intercom",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M19.5 2H4.5A2.5 2.5 0 0 0 2 4.5V19.5A2.5 2.5 0 0 0 4.5 22H19.5C20.882 22 22 20.882 22 19.5V4.5A2.5 2.5 0 0 0 19.5 2M14.666 5.666C14.666 5.299 14.966 4.999 15.334 4.999C15.701 4.999 16.001 5.299 16.001 5.666V14.572A.668 .668 0 0 1 14.666 14.572ZM11.333 5.328A.667 .667 0 0 1 12.667 5.328V14.997A.667 .667 0 0 1 11.333 14.997ZM8 5.666A.668 .668 0 0 1 9.334 5.666V14.572A.668 .668 0 0 1 8 14.572ZM4.666 7A.668 .668 0 0 1 6 7V12.996A.667 .667 0 0 1 4.666 12.996ZM19.1 17.168C18.997 17.256 16.528 19.329 12 19.329S5.002 17.258 4.899 17.168A.667 .667 0 0 1 5.765 16.153C5.804 16.188 8.009 17.996 11.999 17.996C16.039 17.996 18.212 16.174 18.232 16.157A.667 .667 0 0 1 19.172 16.228C19.413 16.508 19.38 16.928 19.1 17.168M19.334 12.996A.668 .668 0 0 1 17.999 12.996V7A.668 .668 0 0 1 19.334 7Z" })
      }
    )
  ] });
});
export {
  IconBrandIntercom
};
