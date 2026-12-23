/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-database-migration{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-migration *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-migration .c{animation:pxi-database-migration-c 1.1s}@keyframes pxi-database-migration-c{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-migration .h{animation:pxi-database-migration-h 1.1s}@keyframes pxi-database-migration-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-1px);opacity:0}42%{transform:translateY(-2px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}60%{transform:translateY(.7px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-migration .a{animation:pxi-database-migration-a 1.1s}@keyframes pxi-database-migration-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.05,1.08)}28%{transform:scale(1.05,1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(.96,.84);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-migration .b{animation:pxi-database-migration-b 1.1s}@keyframes pxi-database-migration-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.96,.84)}50%{transform:scale(.96,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.06,1.08)}88%{transform:none}}}.pxi-database-migration [pathLength]{stroke-dasharray:1}.pxi-database-migration .a{transform-box:view-box;transform-origin:5.75px 20.85px}.pxi-database-migration .b{transform-box:view-box;transform-origin:18.25px 20.85px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDatabaseMigration = forwardRef(function IconDatabaseMigration2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-database-migration", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-database-migration ${className}` : "pxi pxi-database-migration",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 10.75A3.75 1.6 0 1 1 9.5 10.75A3.75 1.6 0 1 1 2 10.75ZM2 10.75V19.25A3.75 1.6 0 0 0 9.5 19.25V10.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.5 10.75A3.75 1.6 0 1 1 22 10.75A3.75 1.6 0 1 1 14.5 10.75ZM14.5 10.75V19.25A3.75 1.6 0 0 0 22 19.25V10.75" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M5.75 6V5.75A2.75 2.75 0 0 1 8.5 3H15.5A2.75 2.75 0 0 1 18.25 5.75V6" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M16.35 4.5L17.97 6.12A0.4 0.4 0 0 0 18.53 6.12L20.15 4.5" })
        ]
      }
    )
  ] });
});
export {
  IconDatabaseMigration
};
