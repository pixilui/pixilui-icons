/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-blueprint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-blueprint *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-blueprint .s{animation:pxi-blueprint-s .9s}@keyframes pxi-blueprint-s{0%,13%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.03,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-blueprint .w{animation:pxi-blueprint-w .75s calc(var(--i)*70ms)}@keyframes pxi-blueprint-w{0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}15%,52%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}53%{opacity:1}90%{stroke-dashoffset:0;opacity:1}}}.pxi-blueprint [pathLength]{stroke-dasharray:1}.pxi-blueprint .s{transform-box:view-box;transform-origin:2.75px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBlueprint = forwardRef(function IconBlueprint2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-blueprint", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-blueprint ${className}` : "pxi pxi-blueprint",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M2.75 8.25A4.25 4.25 0 0 1 7 4L17 4A4.25 4.25 0 0 1 21.25 8.25L21.25 15.75A4.25 4.25 0 0 1 17 20L7 20A4.25 4.25 0 0 1 2.75 15.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "0" }, d: "M9.25 4V9.25H2.75" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "1" }, d: "M21.25 13H14.25V20" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "2" }, d: "M9.25 12.75V16.5" })
        ]
      }
    )
  ] });
});
export {
  IconBlueprint
};
