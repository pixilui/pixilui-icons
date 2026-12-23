/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-responsive{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-responsive *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-responsive .d{animation:pxi-responsive-d .95s}@keyframes pxi-responsive-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.45,1)}36%{transform:scale(.45,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.03,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-responsive .m{animation:pxi-responsive-m .95s}@keyframes pxi-responsive-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.3);opacity:0}17%,34%{transform:translateX(-9px) scale(1.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}64%{transform:translateX(1px) scale(1.05)}84%{transform:none}}}.pxi-responsive .d{transform-box:view-box;transform-origin:2.25px 12px}.pxi-responsive .m{transform-box:view-box;transform-origin:18.4px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconResponsive = forwardRef(function IconResponsive2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-responsive", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-responsive ${className}` : "pxi pxi-responsive",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M12 18.25H6.75A4.5 4.5 0 0 1 2.25 13.75V8A4.5 4.5 0 0 1 6.75 3.5H17.25A4.5 4.5 0 0 1 21.6 6.75M8 21.25H12" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M15 12.05A2.3 2.3 0 0 1 17.3 9.75L19.45 9.75A2.3 2.3 0 0 1 21.75 12.05L21.75 19.2A2.3 2.3 0 0 1 19.45 21.5L17.3 21.5A2.3 2.3 0 0 1 15 19.2Z" }),
            /* @__PURE__ */ jsx("path", { d: "M18.1 18.6H18.65" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconResponsive
};
