/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-javascript{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-javascript *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-javascript .w{animation:pxi-brand-javascript-w 1s}@keyframes pxi-brand-javascript-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-.4px) rotate(9deg)}34%{transform:translateY(-.4px) rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}74%{transform:rotate(0deg)}100%{transform:rotate(0deg)}}}.pxi-brand-javascript .w{transform-box:view-box;transform-origin:22px 22px}.pxi-brand-javascript path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-javascript path{fill:#F7DF1E}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandJavascript = forwardRef(function IconBrandJavascript2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-javascript", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-javascript ${className}` : "pxi pxi-brand-javascript",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M2 2H22V22H2ZM20.36 17.23C20.22 16.32 19.62 15.55 17.86 14.84C17.25 14.55 16.56 14.35 16.36 13.89C16.29 13.61 16.27 13.46 16.32 13.3C16.45 12.76 17.09 12.6 17.59 12.75C17.91 12.85 18.21 13.1 18.4 13.5C19.26 12.93 19.26 12.93 19.86 12.56C19.64 12.21 19.52 12.06 19.37 11.91C18.85 11.32 18.15 11.02 17.01 11.05L16.42 11.12C15.86 11.26 15.32 11.56 15 11.96C14.05 13.04 14.32 14.91 15.47 15.69C16.61 16.54 18.27 16.72 18.49 17.52C18.69 18.5 17.76 18.81 16.85 18.7C16.17 18.55 15.8 18.21 15.39 17.59L13.86 18.46C14.04 18.86 14.24 19.04 14.54 19.39C15.99 20.85 19.61 20.77 20.26 18.55C20.29 18.47 20.46 17.96 20.32 17.17ZM12.88 11.19H11C11 12.81 10.99 14.41 10.99 16.03C10.99 17.06 11.05 18 10.88 18.29C10.6 18.86 9.9 18.79 9.57 18.69C9.24 18.53 9.08 18.3 8.88 17.98C8.83 17.89 8.79 17.81 8.78 17.81L7.26 18.75C7.51 19.28 7.88 19.73 8.36 20.01C9.07 20.44 10.03 20.58 11.03 20.35C11.68 20.16 12.25 19.78 12.54 19.18C12.97 18.4 12.88 17.45 12.87 16.39C12.88 14.68 12.87 12.96 12.87 11.24Z" })
      }
    )
  ] });
});
export {
  IconBrandJavascript
};
