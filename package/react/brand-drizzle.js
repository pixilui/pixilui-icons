/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-drizzle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-drizzle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-drizzle .d{animation:pxi-brand-drizzle-d .7s calc(var(--i)*90ms)}@keyframes pxi-brand-drizzle-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(-1.8px,3.4px);opacity:0}35%{transform:translate(1.8px,-3.4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}76%{transform:translate(-.3px,.6px)}100%{transform:none}}}.pxi-brand-drizzle path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-drizzle path{fill:#C5F74F}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandDrizzle = forwardRef(function IconBrandDrizzle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-drizzle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-drizzle ${className}` : "pxi pxi-brand-drizzle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M6.46 11.85A.86 .86 0 0 0 6.13 10.67A.89 .89 0 0 0 4.93 11L2.12 15.92A.86 .86 0 0 0 2.44 17.1A.89 .89 0 0 0 3.64 16.77Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M15.81 11.85A.86 .86 0 0 0 15.48 10.67A.89 .89 0 0 0 14.28 11L11.46 15.92A.86 .86 0 0 0 11.79 17.1C12.21 17.34 12.75 17.19 12.99 16.77Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "3" }, d: "M21.88 8.08A.86 .86 0 0 0 21.56 6.9A.88 .88 0 0 0 20.36 7.23L17.54 12.15A.86 .86 0 0 0 17.87 13.33A.89 .89 0 0 0 19.07 13Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M12.54 8.08A.86 .86 0 0 0 12.21 6.9A.89 .89 0 0 0 11.01 7.23L8.19 12.15A.86 .86 0 0 0 8.52 13.33C8.94 13.57 9.48 13.42 9.72 13Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandDrizzle
};
