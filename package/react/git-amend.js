/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-amend{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-amend *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-amend .w{animation:pxi-git-amend-w 1.15s}@keyframes pxi-git-amend-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-6px,3px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-4.6px,4.4px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(-7.4px,4px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(-5px,5px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translate(.4px,-.6px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-amend .n{animation:pxi-git-amend-n 1.15s}@keyframes pxi-git-amend-n{0%,22%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(20deg) scale(1.06,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-10deg) scale(.9,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1.1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-amend .l{animation:pxi-git-amend-l 1.15s}@keyframes pxi-git-amend-l{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(.5px)}80%{transform:none}}}.pxi-git-amend .w{transform-box:view-box;transform-origin:13px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitAmend = forwardRef(function IconGitAmend2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-amend", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-amend ${className}` : "pxi pxi-git-amend",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M1.75 17.75H5M12.25 17.75H21.75" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M5.2 17.75a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1 -6.8 0Z" }),
          /* @__PURE__ */ jsx("g", { className: "w", children: /* @__PURE__ */ jsx("path", { d: "M18.43 3.85A1.4 1.4 0 0 1 20.41 3.85L20.9 4.34A1.4 1.4 0 0 1 20.9 6.32L16.39 10.84A0.5 0.5 0 0 1 16.17 10.96L13.71 11.66A0.5 0.5 0 0 1 13.09 11.04L13.79 8.58A0.5 0.5 0 0 1 13.91 8.36Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconGitAmend
};
