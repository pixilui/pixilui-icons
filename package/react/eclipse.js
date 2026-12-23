/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-eclipse{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-eclipse *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eclipse .m{animation:pxi-eclipse-m 1.25s}@keyframes pxi-eclipse-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-3.6px,3.6px) scale(1.12)}50%{transform:translate(-3.6px,3.6px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translate(.6px,-.6px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eclipse .s{animation:pxi-eclipse-s 1.25s}@keyframes pxi-eclipse-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-52deg) scale(.96)}50%{transform:rotate(-52deg) scale(.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(4deg)}96%{transform:none}}}.pxi-eclipse .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEclipse = forwardRef(function IconEclipse2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-eclipse", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-eclipse ${className}` : "pxi pxi-eclipse",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 2.75A9.25 9.25 0 1 0 21.25 12" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9.95 8.4a5.65 5.65 0 1 1 11.3 0a5.65 5.65 0 1 1 -11.3 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconEclipse
};
