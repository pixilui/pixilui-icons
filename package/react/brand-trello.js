/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-trello{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-trello *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-trello .w{animation:pxi-brand-trello-w 1.05s}@keyframes pxi-brand-trello-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-1.6px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(1.6px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(-.5px) rotate(-1deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-brand-trello .w{transform-box:view-box;transform-origin:12px 20px}.pxi-brand-trello path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-trello path{fill:#0052CC}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandTrello = forwardRef(function IconBrandTrello2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-trello", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-brand-trello ${className}` : "pxi pxi-brand-trello",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M19.62 2H4.38A2.38 2.38 0 0 0 2 4.38V19.62A2.38 2.38 0 0 0 4.38 22H19.62A2.38 2.38 0 0 0 22 19.62V4.38A2.38 2.38 0 0 0 19.62 2M10.62 16.41A.79 .79 0 0 1 9.82 17.2H6.49A.8 .8 0 0 1 5.69 16.41V6.48A.79 .79 0 0 1 6.49 5.69H9.82A.8 .8 0 0 1 10.62 6.48ZM18.31 11.85A.79 .79 0 0 1 17.52 12.64H14.18A.79 .79 0 0 1 13.39 11.85V6.48A.79 .79 0 0 1 14.18 5.69H17.52A.8 .8 0 0 1 18.31 6.48Z" })
      }
    )
  ] });
});
export {
  IconBrandTrello
};
