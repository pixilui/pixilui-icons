/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-empty-state{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-empty-state *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-empty-state .e{animation:pxi-empty-state-e 1.25s}@keyframes pxi-empty-state-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-2.2px)}34%{transform:translateX(-2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(2.2px)}66%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-empty-state .i{animation:pxi-empty-state-i 1.25s}@keyframes pxi-empty-state-i{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{transform:scale(1,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:none}70%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}75%{transform:scale(1,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-empty-state .m{animation:pxi-empty-state-m 1.25s}@keyframes pxi-empty-state-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-empty-state .f{animation:pxi-empty-state-f 1.25s}@keyframes pxi-empty-state-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-empty-state .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEmptyState = forwardRef(function IconEmptyState2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-empty-state", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-empty-state ${className}` : "pxi pxi-empty-state",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.99 6.2A5 5 0 0 1 6.2 2.99M10.4 2.75L13.6 2.75M17.8 2.99A5 5 0 0 1 21.01 6.2M21.25 10.4L21.25 13.6M21.01 17.8A5 5 0 0 1 17.8 21.01M13.6 21.25L10.4 21.25M6.2 21.01A5 5 0 0 1 2.99 17.8M2.75 13.6L2.75 10.4" }),
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { className: "i", d: "M9 9.75V11M15 9.75V11" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M10 15H14" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconEmptyState
};
