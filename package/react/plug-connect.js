/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-plug-connect{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-plug-connect *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plug-connect .a{animation:pxi-plug-connect-a .9s}@keyframes pxi-plug-connect-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-2.6px) rotate(-5deg)}34%{transform:translateX(-2.6px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(2.2px) scale(.94,1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(-.6px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plug-connect .b{animation:pxi-plug-connect-b .9s}@keyframes pxi-plug-connect-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(2.6px) rotate(5deg)}34%{transform:translateX(2.6px) rotate(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(-.4px) scale(.92,1.07);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(.6px)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPlugConnect = forwardRef(function IconPlugConnect2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-plug-connect", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-plug-connect ${className}` : "pxi pxi-plug-connect",
        children: [
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M4.5 9.75A2.25 2.25 0 0 1 6.75 7.5L7.75 7.5A2.25 2.25 0 0 1 10 9.75L10 14.25A2.25 2.25 0 0 1 7.75 16.5L6.75 16.5A2.25 2.25 0 0 1 4.5 14.25ZM1.75 12H4.5M10 9.9H12.25M10 14.1H12.25" }) }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M14.5 7.5L17.25 7.5A2.25 2.25 0 0 1 19.5 9.75L19.5 14.25A2.25 2.25 0 0 1 17.25 16.5L14.5 16.5M14.5 7.5V16.5M19.5 12H22.25" }) })
        ]
      }
    )
  ] });
});
export {
  IconPlugConnect
};
