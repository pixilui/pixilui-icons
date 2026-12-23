/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-incident{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-incident *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-incident .t{animation:pxi-incident-t .95s}@keyframes pxi-incident-t{0%{animation-timing-function:ease-in-out}8%{transform:rotate(-9deg);animation-timing-function:ease-in-out}18%{transform:rotate(9deg);animation-timing-function:ease-in-out}28%{transform:rotate(-6deg);animation-timing-function:ease-in-out}38%{transform:rotate(4deg);animation-timing-function:ease-in-out}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-incident .f{animation:pxi-incident-f .95s}@keyframes pxi-incident-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.15,.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:skewX(8deg) scale(.8,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:skewX(-9deg) scale(1.15,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:skewX(4deg) scale(.92,1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-incident .f{transform-box:view-box;transform-origin:12px 17.6px}.pxi-incident .t{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconIncident = forwardRef(function IconIncident2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-incident", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-incident ${className}` : "pxi pxi-incident",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M9.5 4.6A2.9 2.9 0 0 1 14.5 4.6L21.6 16.6A2.9 2.9 0 0 1 19.1 21H4.9A2.9 2.9 0 0 1 2.4 16.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12 9.25C12.4 11 14.9 12.2 14.9 14.7A2.9 2.9 0 0 1 9.1 14.7C9.1 13.7 9.6 13 10.2 12.5C10.4 13.1 10.8 13.5 11.3 13.6C11 12 11.2 10.4 12 9.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconIncident
};
