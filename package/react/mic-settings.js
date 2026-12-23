/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mic-settings{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mic-settings *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mic-settings .k{animation:pxi-mic-settings-k 1s}@keyframes pxi-mic-settings-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mic-settings .m{animation:pxi-mic-settings-m 1s}@keyframes pxi-mic-settings-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-mic-settings .m{transform-box:view-box;transform-origin:7.75px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMicSettings = forwardRef(function IconMicSettings2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mic-settings", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mic-settings ${className}` : "pxi pxi-mic-settings",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.25 6A3.5 3.5 0 0 1 7.75 2.5L7.75 2.5A3.5 3.5 0 0 1 11.25 6L11.25 10A3.5 3.5 0 0 1 7.75 13.5L7.75 13.5A3.5 3.5 0 0 1 4.25 10Z" }),
            /* @__PURE__ */ jsx("path", { d: "M1.75 10.5A6.25 6.25 0 0 0 13.75 10.5M7.75 16.75V21.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M19.25 3V21" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M17.15 14.5a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconMicSettings
};
