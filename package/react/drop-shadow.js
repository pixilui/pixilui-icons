/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-drop-shadow{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-drop-shadow *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drop-shadow .a{animation:pxi-drop-shadow-a .95s}@keyframes pxi-drop-shadow-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translate(-1.8px,-1.8px) scale(.97)}42%{transform:translate(-1.8px,-1.8px) scale(.97);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translate(2.4px,2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translate(-.6px,-.6px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drop-shadow .s{animation:pxi-drop-shadow-s .95s}@keyframes pxi-drop-shadow-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translate(1.4px,1.4px) scale(1.06)}42%{transform:translate(1.4px,1.4px) scale(1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translate(-1px,-1px) scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(.3px,.3px)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDropShadow = forwardRef(function IconDropShadow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-drop-shadow", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-drop-shadow ${className}` : "pxi pxi-drop-shadow",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 6.75A4 4 0 0 1 6.75 2.75L13.25 2.75A4 4 0 0 1 17.25 6.75L17.25 13.25A4 4 0 0 1 13.25 17.25L6.75 17.25A4 4 0 0 1 2.75 13.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M20.75 8.25A4 4 0 0 1 21.25 10.2V17A4.25 4.25 0 0 1 17 21.25H10.2A4 4 0 0 1 8.25 20.75" })
        ]
      }
    )
  ] });
});
export {
  IconDropShadow
};
