/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-database-shard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-shard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-shard .l{animation:pxi-database-shard-l 1s}@keyframes pxi-database-shard-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1.6px)}24%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translate(-2px,.8px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(-1.6px,.8px) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateX(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-shard .r{animation:pxi-database-shard-r 1s}@keyframes pxi-database-shard-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.6px)}24%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translate(2px,-.8px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(1.6px,-.8px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}}.pxi-database-shard .l{transform-box:view-box;transform-origin:6.75px 21px}.pxi-database-shard .r{transform-box:view-box;transform-origin:17.25px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDatabaseShard = forwardRef(function IconDatabaseShard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-database-shard", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-database-shard ${className}` : "pxi pxi-database-shard",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.25 2.6C6.4 2.8 3.25 4 3.25 5.75V18.25C3.25 20 6.4 21.2 10.25 21.4Z" }),
            /* @__PURE__ */ jsx("path", { d: "M3.25 12C3.25 13.7 6.4 14.9 10.25 15.1" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.75 2.6C17.6 2.8 20.75 4 20.75 5.75V18.25C20.75 20 17.6 21.2 13.75 21.4Z" }),
            /* @__PURE__ */ jsx("path", { d: "M20.75 12C20.75 13.7 17.6 14.9 13.75 15.1" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconDatabaseShard
};
