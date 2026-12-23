/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-database-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-add .p{animation:pxi-database-add-p .85s}@keyframes pxi-database-add-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(4px,3px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}48%{transform:translate(-1.6px,-1.2px) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(.3px,.2px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-add .m{animation:pxi-database-add-m .85s}@keyframes pxi-database-add-m{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.3px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-add .t{animation:pxi-database-add-t .85s}@keyframes pxi-database-add-t{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.9px);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDatabaseAdd = forwardRef(function IconDatabaseAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-database-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-database-add ${className}` : "pxi pxi-database-add",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4 5.5V18.5A8 3 0 0 0 11.25 21.5M20 5.5V11.5" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4 12A8 3 0 0 0 12 15" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4 5.5A8 3 0 1 1 20 5.5A8 3 0 1 1 4 5.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M17.75 14.5V21.5M14.25 18H21.25" })
        ]
      }
    )
  ] });
});
export {
  IconDatabaseAdd
};
