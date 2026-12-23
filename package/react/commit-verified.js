/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-commit-verified{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-commit-verified *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-commit-verified .s{animation:pxi-commit-verified-s 1.05s}@keyframes pxi-commit-verified-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-14deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(96deg) scale(1.06)}76%{transform:rotate(88deg)}90%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-commit-verified .k{animation:pxi-commit-verified-k 1.05s}@keyframes pxi-commit-verified-k{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}70%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-commit-verified .l{animation:pxi-commit-verified-l 1.05s}@keyframes pxi-commit-verified-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.2,1)}78%{transform:none}}}.pxi-commit-verified [pathLength]{stroke-dasharray:1}.pxi-commit-verified .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCommitVerified = forwardRef(function IconCommitVerified2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-commit-verified", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-commit-verified ${className}` : "pxi pxi-commit-verified",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M1.5 12H4M20 12H22.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M10.83 5.38A1.81 1.81 0 0 1 13.17 5.38L14.04 6.12A1.2 1.2 0 0 0 14.71 6.4L15.85 6.5A1.81 1.81 0 0 1 17.5 8.15L17.6 9.29A1.2 1.2 0 0 0 17.88 9.96L18.62 10.83A1.81 1.81 0 0 1 18.62 13.17L17.88 14.04A1.2 1.2 0 0 0 17.6 14.71L17.5 15.85A1.81 1.81 0 0 1 15.85 17.5L14.71 17.6A1.2 1.2 0 0 0 14.04 17.88L13.17 18.62A1.81 1.81 0 0 1 10.83 18.62L9.96 17.88A1.2 1.2 0 0 0 9.29 17.6L8.15 17.5A1.81 1.81 0 0 1 6.5 15.85L6.4 14.71A1.2 1.2 0 0 0 6.12 14.04L5.38 13.17A1.81 1.81 0 0 1 5.38 10.83L6.12 9.96A1.2 1.2 0 0 0 6.4 9.29L6.5 8.15A1.81 1.81 0 0 1 8.15 6.5L9.29 6.4A1.2 1.2 0 0 0 9.96 6.12Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M9.12 12.26L10.89 13.96A0.4 0.4 0 0 0 11.47 13.93L14.88 9.78" })
        ]
      }
    )
  ] });
});
export {
  IconCommitVerified
};
