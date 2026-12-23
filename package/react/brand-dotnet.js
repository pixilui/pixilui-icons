/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-dotnet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-dotnet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-dotnet .d{animation:pxi-brand-dotnet-d 1.05s}@keyframes pxi-brand-dotnet-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:none}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-dotnet .l{animation:pxi-brand-dotnet-l .62s calc(var(--i)*70ms)}@keyframes pxi-brand-dotnet-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(.8px) scale(1.04,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateY(.2px)}100%{transform:none}}}.pxi-brand-dotnet path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-dotnet path{fill:#512BD4}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandDotnet = forwardRef(function IconBrandDotnet2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-dotnet", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-dotnet ${className}` : "pxi pxi-brand-dotnet",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "3" }, d: "M22 9.31H19.94V15.61H18.76V9.31H16.7V8.28H22Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M16.29 15.61H12.27V8.28H16.13V9.31H13.46V11.39H15.92V12.41H13.46V14.59H16.29Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M10.7 15.61H9.4L5.98 10.22A2.5 2.5 0 0 1 5.77 9.79H5.74Q5.78 10.03 5.78 10.8V15.61H4.63V8.28H6.01L9.32 13.54Q9.53 13.87 9.59 13.99H9.61Q9.56 13.7 9.56 13V8.27H10.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M3.45 15.04A.72 .69 0 0 1 2.72 15.73A.72 .69 0 0 1 2 15.03A.72 .69 0 0 1 2.72 14.34A.72 .69 0 0 1 3.45 15.04" })
        ]
      }
    )
  ] });
});
export {
  IconBrandDotnet
};
