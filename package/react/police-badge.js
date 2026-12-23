/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-police-badge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-police-badge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-police-badge .b{animation:pxi-police-badge-b 1s}@keyframes pxi-police-badge-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.06,1.02)}24%{transform:scale(.06,1.02);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.06,1)}64%{transform:scale(.98,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-police-badge .s{animation:pxi-police-badge-s 1s}@keyframes pxi-police-badge-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:rotate(-60deg)}24%{transform:rotate(-144deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(14deg) scale(1.14)}76%{transform:rotate(-3deg)}92%{transform:none}}}.pxi-police-badge .b{transform-box:view-box;transform-origin:12px 12px}.pxi-police-badge .s{transform-box:view-box;transform-origin:12px 11.8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPoliceBadge = forwardRef(function IconPoliceBadge2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-police-badge", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-police-badge ${className}` : "pxi pxi-police-badge",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 2.4C12.35 2.4 12.7 2.47 13 2.6L18.4 4.75A2.25 2.25 0 0 1 19.8 6.85V11.5C19.8 16.3 16.9 19.5 13 21.3A2.3 2.3 0 0 1 11 21.3C7.1 19.5 4.2 16.3 4.2 11.5V6.85A2.25 2.25 0 0 1 5.6 4.75L11 2.6C11.3 2.47 11.65 2.4 12 2.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M11.54 7.9A0.5 0.5 0 0 1 12.46 7.9L13.25 9.71A0.2 0.2 0 0 0 13.41 9.83L15.37 10.02A0.5 0.5 0 0 1 15.66 10.89L14.18 12.2A0.2 0.2 0 0 0 14.12 12.39L14.54 14.32A0.5 0.5 0 0 1 13.8 14.86L12.1 13.86A0.2 0.2 0 0 0 11.9 13.86L10.2 14.86A0.5 0.5 0 0 1 9.46 14.32L9.88 12.39A0.2 0.2 0 0 0 9.82 12.2L8.34 10.89A0.5 0.5 0 0 1 8.63 10.02L10.59 9.83A0.2 0.2 0 0 0 10.75 9.71Z" })
        ] })
      }
    )
  ] });
});
export {
  IconPoliceBadge
};
