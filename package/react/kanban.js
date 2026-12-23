/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-kanban{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-kanban *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-kanban .a{animation:pxi-kanban-a .9s}@keyframes pxi-kanban-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,.62)}58%{transform:scale(1,.62);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(1,1.02);animation-timing-function:cubic-bezier(.23,1,.32,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-kanban .b{animation:pxi-kanban-b .9s}@keyframes pxi-kanban-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:scale(1,1.42)}44%{transform:scale(1,1.42);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:scale(1,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-kanban .c{animation:pxi-kanban-c .9s}@keyframes pxi-kanban-c{0%,34%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1,1.28)}66%{transform:scale(1,1.28);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:scale(1,.99)}}}.pxi-kanban .a{transform-box:view-box;transform-origin:5.5px 3.25px}.pxi-kanban .b{transform-box:view-box;transform-origin:12px 3.25px}.pxi-kanban .c{transform-box:view-box;transform-origin:18.5px 3.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconKanban = forwardRef(function IconKanban2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-kanban", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-kanban ${className}` : "pxi pxi-kanban",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 5.15A1.9 1.9 0 0 1 4.9 3.25L6.1 3.25A1.9 1.9 0 0 1 8 5.15L8 18.85A1.9 1.9 0 0 1 6.1 20.75L4.9 20.75A1.9 1.9 0 0 1 3 18.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.5 5.15A1.9 1.9 0 0 1 11.4 3.25L12.6 3.25A1.9 1.9 0 0 1 14.5 5.15L14.5 10.85A1.9 1.9 0 0 1 12.6 12.75L11.4 12.75A1.9 1.9 0 0 1 9.5 10.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M16 5.15A1.9 1.9 0 0 1 17.9 3.25L19.1 3.25A1.9 1.9 0 0 1 21 5.15L21 14.85A1.9 1.9 0 0 1 19.1 16.75L17.9 16.75A1.9 1.9 0 0 1 16 14.85Z" })
        ]
      }
    )
  ] });
});
export {
  IconKanban
};
