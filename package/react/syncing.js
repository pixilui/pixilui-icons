/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-syncing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-syncing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-syncing .a{animation:pxi-syncing-fly .55s}@keyframes pxi-syncing-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(0px,-7px);opacity:0}31%{transform:translate(0px,5.95px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-syncing .c{animation:pxi-syncing-c .55s}@keyframes pxi-syncing-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-1px) scale(1.04)}65%{transform:translateY(.3px)}}:is([data-working],[aria-busy=true]) .pxi-syncing .a{animation:pxi-syncing-loop 1.1s infinite}@keyframes pxi-syncing-loop{0%{transform:translateY(5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:none;opacity:1}70%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}to{transform:translateY(-6px);opacity:0}}}[data-pxi-paused] .pxi-syncing *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSyncing = forwardRef(function IconSyncing2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-syncing", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-syncing ${className}` : "pxi pxi-syncing",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8 17.75H7A4.75 4.75 0 0 1 6.4 8.3A5.9 5.9 0 0 1 17.9 9.1A4.35 4.35 0 0 1 17.25 17.75H16" }),
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M12 12L12 21M9 18.25L11.36 20.61A0.9 0.9 0 0 0 12.64 20.61L15 18.25" }) })
        ]
      }
    )
  ] });
});
export {
  IconSyncing
};
