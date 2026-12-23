/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-database{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database .t{animation:pxi-database-t .85s}@keyframes pxi-database-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-3.2px)}48%{transform:translateY(-3.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database .m{animation:pxi-database-m .85s}@keyframes pxi-database-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-1px)}38%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.4px)}62%{transform:none}70%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database .d{animation:pxi-database-d .85s}@keyframes pxi-database-d{50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.03,.95)}66%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.05,.9)}90%{transform:none}}}.pxi-database .d{transform-box:view-box;transform-origin:12px 21.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDatabase = forwardRef(function IconDatabase2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-database", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-database ${className}` : "pxi pxi-database",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M4 14.35V18.75A8 2.9 0 0 0 20 18.75V14.35" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4 9.95V14.35A8 2.9 0 0 0 20 14.35V9.95" }),
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M4 5.55A8 2.9 0 1 1 20 5.55A8 2.9 0 1 1 4 5.55Z" }),
            /* @__PURE__ */ jsx("path", { d: "M4 5.55V9.95A8 2.9 0 0 0 20 9.95V5.55" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconDatabase
};
