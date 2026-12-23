/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-window-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-window-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-window-add .w{animation:pxi-window-add-w .9s}@keyframes pxi-window-add-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1,.36)}30%{transform:scale(1,.36);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.01,1.06)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-window-add .s{animation:pxi-window-add-s .9s}@keyframes pxi-window-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}46%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(8deg) scale(1.3)}90%{transform:scale(.98)}}}.pxi-window-add .w{transform-box:view-box;transform-origin:12px 3.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWindowAdd = forwardRef(function IconWindowAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-window-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-window-add ${className}` : "pxi pxi-window-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M11.5 20.5L7 20.5A4.5 4.5 0 0 1 2.5 16L2.5 8A4.5 4.5 0 0 1 7 3.5L17 3.5A4.5 4.5 0 0 1 21.5 8L21.5 11.5" }),
            /* @__PURE__ */ jsx("path", { d: "M2.5 9H21.5" }),
            /* @__PURE__ */ jsx("path", { d: "M5.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6 6.25L6.01 6.25M8.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 6.25L9.01 6.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.25 14.75L18.25 21.25M15 18L21.5 18" })
        ]
      }
    )
  ] });
});
export {
  IconWindowAdd
};
