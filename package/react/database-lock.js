/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-database-lock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-lock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-lock .t{animation:pxi-database-lock-t .95s}@keyframes pxi-database-lock-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-2.4px) rotate(-5deg)}30%{transform:translateY(-2.4px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-lock .m{animation:pxi-database-lock-m .95s}@keyframes pxi-database-lock-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1.2px)}34%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-lock .s{animation:pxi-database-lock-s .95s}@keyframes pxi-database-lock-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-2.4px) rotate(-14deg)}46%{transform:translateY(-2.4px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}}.pxi-database-lock .s{transform-box:view-box;transform-origin:19.75px 16.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDatabaseLock = forwardRef(function IconDatabaseLock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-database-lock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-database-lock ${className}` : "pxi pxi-database-lock",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4 5.5V18.5A8 3 0 0 0 11.25 21.5M20 5.5V9.5" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4 12A8 3 0 0 0 11 14.97" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4 5.5A8 3 0 1 1 20 5.5A8 3 0 1 1 4 5.5Z" }),
          /* @__PURE__ */ jsx("path", { d: "M14 18.3A1.8 1.8 0 0 1 15.8 16.5L19.7 16.5A1.8 1.8 0 0 1 21.5 18.3L21.5 19.95A1.8 1.8 0 0 1 19.7 21.75L15.8 21.75A1.8 1.8 0 0 1 14 19.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.75 16.5V15.25A2 2 0 0 1 19.75 15.25V16.5" })
        ]
      }
    )
  ] });
});
export {
  IconDatabaseLock
};
