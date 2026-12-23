/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-upgrade{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-upgrade *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-upgrade .a{animation:pxi-upgrade-a .95s}@keyframes pxi-upgrade-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.4px) scale(1.05,.85);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-7px);opacity:0}37%{transform:translateY(7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateY(-1.6px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-upgrade .h{animation:pxi-upgrade-h .95s}@keyframes pxi-upgrade-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2px) scale(.97,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(.4px)}84%{transform:none}}}.pxi-upgrade .h{transform-box:view-box;transform-origin:12px 22px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUpgrade = forwardRef(function IconUpgrade2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-upgrade", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-upgrade ${className}` : "pxi pxi-upgrade",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M10.5 2.77A3 3 0 0 1 13.5 2.77L19.25 6.08A3 3 0 0 1 20.75 8.68L20.75 15.32A3 3 0 0 1 19.25 17.92L13.5 21.23A3 3 0 0 1 10.5 21.23L4.75 17.92A3 3 0 0 1 3.25 15.32L3.25 8.68A3 3 0 0 1 4.75 6.08Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 16.25L12 8.25M8.6 11.15L11.36 8.39A0.9 0.9 0 0 1 12.64 8.39L15.4 11.15" })
        ]
      }
    )
  ] });
});
export {
  IconUpgrade
};
