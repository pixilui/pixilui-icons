/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-google-calendar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-google-calendar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-google-calendar .n{animation:pxi-brand-google-calendar-n .95s}@keyframes pxi-brand-google-calendar-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(1,.05)}28%{transform:scale(1,.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1,1.12)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-google-calendar .f{animation:pxi-brand-google-calendar-f .95s}@keyframes pxi-brand-google-calendar-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.7px) scale(1.02,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}}.pxi-brand-google-calendar .n{transform-box:view-box;transform-origin:12px 12.1px}.pxi-brand-google-calendar .f{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-google-calendar path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-google-calendar path{fill:var(--c)}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGoogleCalendar = forwardRef(function IconBrandGoogleCalendar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-google-calendar", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-google-calendar ${className}` : "pxi pxi-brand-google-calendar",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--c": "#FBBC04" }, d: "M17.26 6.74H22V17.26H17.26Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--c": "#34A853" }, d: "M6.74 22H17.26V17.26H6.74Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--c": "#4285F4" }, d: "M17.26 6.74V2H3.58A1.58 1.58 0 0 0 2 3.58V17.26H6.74V6.74Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--c": "#4285F4" }, d: "M11.26 11.95V11.89Q11.6 11.71 11.83 11.38C12.06 11.04 12.06 10.88 12.06 10.56Q12.06 10.09 11.81 9.7A1.71 1.71 0 0 0 11.12 9.11A2.25 2.25 0 0 0 10.12 8.9Q9.37 8.9 8.89 9.28Q8.4 9.67 8.23 10.18L9.13 10.56Q9.24 10.25 9.47 10.03Q9.71 9.82 10.11 9.82Q10.53 9.82 10.79 10.04A.72 .72 0 0 1 11.06 10.62Q11.06 11.04 10.76 11.27T10.02 11.51H9.55V12.41H10.08Q10.59 12.41 10.93 12.69Q11.27 12.96 11.27 13.39Q11.27 13.81 10.95 14.08C10.62 14.35 10.47 14.35 10.18 14.35Q9.74 14.35 9.43 14.09Q9.12 13.83 8.99 13.36L8.08 13.74Q8.3 14.51 8.89 14.9Q9.48 15.3 10.18 15.3A2.37 2.37 0 0 0 11.25 15.06Q11.73 14.82 12.01 14.4Q12.28 13.98 12.28 13.44Q12.28 12.9 11.99 12.52A1.72 1.72 0 0 0 11.26 11.95M13 10.34L13.5 11.1L14.5 10.37V15.16H15.49V9.04H14.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--c": "#1967D2" }, d: "M20.42 2H17.68V6.32H22V3.58A1.58 1.58 0 0 0 20.42 2" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--c": "#EA4335" }, d: "M17.68 21.58L21.58 17.68H17.68Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--c": "#188038" }, d: "M2 20.42C2 21.29 2.71 22 3.58 22H6.32V17.68H2Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandGoogleCalendar
};
