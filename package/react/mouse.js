/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mouse{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mouse *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mouse .w{animation:pxi-mouse-w .85s}@keyframes pxi-mouse-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(2.4px) scale(1,.4);opacity:0}17%{transform:translateY(-2.2px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{opacity:1}34%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(2.4px) scale(1,.4);opacity:0}51%{transform:translateY(-2.2px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{opacity:1}74%{transform:translateY(.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mouse .m{animation:pxi-mouse-m .85s}@keyframes pxi-mouse-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMouse = forwardRef(function IconMouse2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mouse", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mouse ${className}` : "pxi pxi-mouse",
        children: /* @__PURE__ */ jsxs("g", { className: "m", children: [
          /* @__PURE__ */ jsx("path", { d: "M5.75 8.5A6.25 6.25 0 0 1 12 2.25L12 2.25A6.25 6.25 0 0 1 18.25 8.5L18.25 15.5A6.25 6.25 0 0 1 12 21.75L12 21.75A6.25 6.25 0 0 1 5.75 15.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M12 6.5V9.5" })
        ] })
      }
    )
  ] });
});
export {
  IconMouse
};
