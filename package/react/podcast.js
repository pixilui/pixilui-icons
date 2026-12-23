/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-podcast{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-podcast *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-podcast .m{animation:pxi-podcast-m .9s}@keyframes pxi-podcast-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-1.2px) scale(.97,1.04)}56%{transform:translateY(.2px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-podcast .a{animation:pxi-podcast-a .9s}@keyframes pxi-podcast-a{0%,6%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.72)}22%{transform:scale(.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.08)}64%{transform:scale(.99)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-podcast .b{animation:pxi-podcast-b .9s}@keyframes pxi-podcast-b{0%,10%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.82)}34%{transform:scale(.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.06)}78%{transform:scale(.99)}}}.pxi-podcast .m{transform-box:view-box;transform-origin:12px 21.5px}.pxi-podcast .a{transform-box:view-box;transform-origin:12px 9.75px}.pxi-podcast .b{transform-box:view-box;transform-origin:12px 9.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPodcast = forwardRef(function IconPodcast2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-podcast", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-podcast ${className}` : "pxi pxi-podcast",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.75 15.95A2.2 2.2 0 0 1 11.95 13.75L12.05 13.75A2.2 2.2 0 0 1 14.25 15.95L14.25 19.3A2.2 2.2 0 0 1 12.05 21.5L11.95 21.5A2.2 2.2 0 0 1 9.75 19.3Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.25 9.75a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7.6 13.5A5.75 5.75 0 1 1 16.4 13.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6 17.1A9.25 9.25 0 1 1 18 17.1" })
        ]
      }
    )
  ] });
});
export {
  IconPodcast
};
