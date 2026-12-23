/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-copilot{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-copilot *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-copilot .h{animation:pxi-brand-copilot-h 1.15s}@keyframes pxi-brand-copilot-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.8px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(-1px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-copilot .e{animation:pxi-brand-copilot-e 1.15s}@keyframes pxi-brand-copilot-e{0%,22%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:none}54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}}.pxi-brand-copilot .h{transform-box:view-box;transform-origin:12px 20px}.pxi-brand-copilot path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandCopilot = forwardRef(function IconBrandCopilot2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-copilot", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-copilot ${className}` : "pxi pxi-brand-copilot",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M21.94 16.16C21.22 17.41 17.05 20.35 12 20.35S2.78 17.41 2.06 16.16A.5 .5 0 0 1 2 15.95V13.56A.83 .83 0 0 1 2.04 13.38C2.35 12.6 3.17 11.47 4.21 11.16C4.35 10.81 4.56 10.28 4.75 9.9A8.33 8.33 0 0 1 4.71 8.99C4.71 7.88 4.94 6.91 5.65 6.19C5.98 5.85 6.39 5.59 6.88 5.39C8.05 4.45 9.71 3.65 11.98 3.65S15.95 4.45 17.12 5.39C17.61 5.59 18.02 5.85 18.35 6.19C19.06 6.91 19.29 7.89 19.29 8.99C19.29 9.3 19.28 9.61 19.25 9.9C19.44 10.28 19.65 10.81 19.79 11.16C20.83 11.47 21.65 12.6 21.96 13.38A.67 .67 0 0 1 22 13.56V15.95A.5 .5 0 0 1 21.94 16.16M12.14 11.17H11.86A3.33 3.33 0 0 1 11.56 11.59C10.92 12.38 9.96 12.84 8.64 12.84C7.2 12.84 6.15 12.54 5.49 11.79A1.67 1.67 0 0 1 5.42 11.7L5.33 11.79V17.28C6.53 17.93 9.09 19.09 12 19.09S17.47 17.93 18.67 17.28V11.79L18.59 11.7S18.56 11.74 18.51 11.79C17.85 12.54 16.8 12.84 15.36 12.84C14.04 12.84 13.08 12.38 12.44 11.59A3.33 3.33 0 0 1 12.14 11.17M12.68 8.73C12.79 9.61 13.01 10.32 13.41 10.81C13.78 11.26 14.35 11.59 15.36 11.59C16.67 11.59 17.27 11.31 17.58 10.96C17.9 10.6 18.04 10 18.04 8.99C18.04 8.04 17.84 7.46 17.45 7.06C17.06 6.66 16.36 6.34 15.1 6.21C13.86 6.07 13.27 6.32 12.99 6.65C12.77 6.9 12.63 7.32 12.63 7.96V7.98Q12.63 8.31 12.68 8.73M11.32 8.73Q11.38 8.31 11.38 7.98V7.96C11.37 7.32 11.23 6.9 11.01 6.65C10.73 6.32 10.14 6.07 8.9 6.21C7.65 6.34 6.94 6.66 6.55 7.06C6.16 7.46 5.96 8.04 5.96 8.99C5.96 10 6.1 10.6 6.42 10.96C6.73 11.31 7.33 11.59 8.64 11.59C9.65 11.59 10.22 11.26 10.59 10.81C10.99 10.32 11.21 9.61 11.32 8.73" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M14.08 13.88C14.54 13.88 14.92 14.26 14.92 14.71V16.38C14.92 16.84 14.54 17.21 14.08 17.21S13.25 16.84 13.25 16.38V14.71C13.25 14.26 13.63 13.88 14.08 13.88M9.92 13.88C10.37 13.88 10.75 14.26 10.75 14.71V16.38C10.75 16.84 10.37 17.21 9.92 17.21S9.08 16.84 9.08 16.38V14.71C9.08 14.26 9.46 13.88 9.92 13.88" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandCopilot
};
