/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-cursor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-cursor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-cursor .c{animation:pxi-text-cursor-c 1.1s}@keyframes pxi-text-cursor-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-5px);animation-timing-function:steps(1)}30%{transform:translateX(-5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(-1.6px);animation-timing-function:steps(1)}48%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1.8px);animation-timing-function:steps(1)}66%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{opacity:1;animation-timing-function:steps(1)}84%{opacity:0;animation-timing-function:steps(1)}91%{opacity:1}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-cursor .m{animation:pxi-text-cursor-m 1.1s}@keyframes pxi-text-cursor-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-5px);animation-timing-function:steps(1)}30%{transform:translateX(-5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(-1.6px);animation-timing-function:steps(1)}48%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1.8px);animation-timing-function:steps(1)}66%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{opacity:1;animation-timing-function:steps(1)}84%{opacity:0;animation-timing-function:steps(1)}91%{opacity:1}100%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextCursor = forwardRef(function IconTextCursor2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-cursor", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-cursor ${className}` : "pxi pxi-text-cursor",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8.25 3C10.6 3 12 3.8 12 5.75C12 3.8 13.4 3 15.75 3M12 5.75V18.25M8.25 21C10.6 21 12 20.2 12 18.25C12 20.2 13.4 21 15.75 21" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M10.25 12H13.75" })
        ]
      }
    )
  ] });
});
export {
  IconTextCursor
};
