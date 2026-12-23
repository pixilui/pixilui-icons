/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hot-reload{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hot-reload *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hot-reload .r{animation:pxi-hot-reload-r 1s}@keyframes pxi-hot-reload-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(196deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(177deg)}94%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hot-reload .f{animation:pxi-hot-reload-f 1s}@keyframes pxi-hot-reload-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:scale(.8,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:skewX(7deg) scale(.95,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:skewX(-6deg) scale(1.05,.85);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:skewX(3deg) scale(.97,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-hot-reload .r{transform-box:view-box;transform-origin:12px 12px}.pxi-hot-reload .f{transform-box:view-box;transform-origin:12px 16.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHotReload = forwardRef(function IconHotReload2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hot-reload", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hot-reload ${className}` : "pxi pxi-hot-reload",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.54 8.92A9 9 0 0 1 19.95 7.77M20.7 3.9L20.39 7.85A0.5 0.5 0 0 1 19.85 8.31L15.9 8" }),
            /* @__PURE__ */ jsx("path", { d: "M20.46 15.08A9 9 0 0 1 4.05 16.23M3.3 20.1L3.61 16.15A0.5 0.5 0 0 1 4.15 15.69L8.1 16" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12.2 7.25C13.4 9.3 15.5 10.4 15.5 13.1A3.5 3.5 0 0 1 8.5 13.1C8.5 11.7 9.1 11 9.7 10.1C10.1 10.9 10.6 11.1 11 10.7C11.6 10.1 11.5 8.6 12.2 7.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconHotReload
};
