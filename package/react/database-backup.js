/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-database-backup{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-backup *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-backup .a{animation:pxi-database-backup-a .95s}@keyframes pxi-database-backup-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-9px);opacity:0}35%{transform:translateY(7px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}66%{transform:translateY(-1.6px)}86%{transform:translateY(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-backup .t{animation:pxi-database-backup-t .95s}@keyframes pxi-database-backup-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-4px)}46%{transform:translateY(-4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-backup .m{animation:pxi-database-backup-m .95s}@keyframes pxi-database-backup-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-1.8px)}48%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDatabaseBackup = forwardRef(function IconDatabaseBackup2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-database-backup", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-database-backup ${className}` : "pxi pxi-database-backup",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4 5.5V18.5A8 3 0 0 0 11.25 21.5M20 5.5V11" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4 12A8 3 0 0 0 12 15" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4 5.5A8 3 0 1 1 20 5.5A8 3 0 1 1 4 5.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M17.75 21.5L17.75 15M14.75 17.5L17.11 15.14A0.9 0.9 0 0 1 18.39 15.14L20.75 17.5" })
        ]
      }
    )
  ] });
});
export {
  IconDatabaseBackup
};
