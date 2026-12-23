/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bell-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bell-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bell-add .s{animation:pxi-bell-add-s 1.05s}@keyframes pxi-bell-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}20%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:rotate(8deg) scale(1.35)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bell-add .b{animation:pxi-bell-add-b 1.05s}@keyframes pxi-bell-add-b{0%,28%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}65%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bell-add .c{animation:pxi-bell-add-c 1.05s}@keyframes pxi-bell-add-c{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateX(-4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(3.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}69%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-bell-add .b{transform-box:view-box;transform-origin:12px 3px}.pxi-bell-add .s{transform-box:view-box;transform-origin:12px 11.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBellAdd = forwardRef(function IconBellAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bell-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bell-add ${className}` : "pxi pxi-bell-add",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.25 9.5A6.75 6.75 0 0 1 18.75 9.5V12C18.75 13.1 19.1 13.9 19.7 14.8L20.3 15.7A1.35 1.35 0 0 1 19.2 17.8H4.8A1.35 1.35 0 0 1 3.7 15.7L4.3 14.8C4.9 13.9 5.25 13.1 5.25 12Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9 20.25A3.25 2.2 0 0 0 15 20.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 8.75L12 13.75M9.5 11.25L14.5 11.25" })
        ]
      }
    )
  ] });
});
export {
  IconBellAdd
};
