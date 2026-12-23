/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ceiling-fan{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ceiling-fan *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ceiling-fan .f{animation:pxi-ceiling-fan-f 1.3s}@keyframes pxi-ceiling-fan-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}8%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:rotate(140deg);animation-timing-function:linear}50%{transform:rotate(680deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:rotate(960deg)}}}.pxi-ceiling-fan .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCeilingFan = forwardRef(function IconCeilingFan2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ceiling-fan", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ceiling-fan ${className}` : "pxi pxi-ceiling-fan",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 10.25C9.5 8.5 9.25 3 12.75 2.75C16 2.5 15.75 7.25 12.9 10.2" }),
            /* @__PURE__ */ jsx("path", { d: "M13.52 12.88C16.28 11.58 21.17 14.12 19.64 17.27C18.23 20.21 14.24 17.62 13.11 13.68" }),
            /* @__PURE__ */ jsx("path", { d: "M10.48 12.88C10.22 15.92 5.58 18.88 3.61 15.98C1.77 13.29 6.01 11.13 9.99 12.12" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M10.25 12a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconCeilingFan
};
