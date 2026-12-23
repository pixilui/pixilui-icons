/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shovel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shovel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shovel .s{animation:pxi-shovel-s 1.05s}@keyframes pxi-shovel-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(1.4px,-1.4px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(-1.2px,1.2px)}38%{transform:translate(-1.2px,1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(1px,-1.6px) rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-5deg)}92%{transform:none}}}.pxi-shovel .s{transform-box:view-box;transform-origin:8px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShovel = forwardRef(function IconShovel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shovel", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shovel ${className}` : "pxi pxi-shovel",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsx("path", { d: "M10.4 13.6L18.75 5.25M16.5 3L21 7.5" }),
          /* @__PURE__ */ jsx("path", { d: "M12.75 16L8 11.25C5 12.4 3.25 14 3.25 16.5V20.75H7.5C10 20.75 11.6 19 12.75 16Z" })
        ] })
      }
    )
  ] });
});
export {
  IconShovel
};
