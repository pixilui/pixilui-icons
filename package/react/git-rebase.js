/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-rebase{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-rebase *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-rebase .a{animation:pxi-git-rebase-a 1.1s}@keyframes pxi-git-rebase-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-.6px) scale(.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(1.4px) scale(1.1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-rebase .c{animation:pxi-git-rebase-c 1.1s}@keyframes pxi-git-rebase-c{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}48%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-rebase .h{animation:pxi-git-rebase-h 1.1s}@keyframes pxi-git-rebase-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1px);opacity:0}38%{transform:translateY(-3px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}58%{transform:translateY(.8px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-rebase .b{animation:pxi-git-rebase-b 1.1s}@keyframes pxi-git-rebase-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.3);opacity:0}50%{transform:translateY(-5px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{opacity:1}70%{transform:translateY(.9px) scale(1.12,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-rebase .e{animation:pxi-git-rebase-e 1.1s}@keyframes pxi-git-rebase-e{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0,1)}62%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}}.pxi-git-rebase [pathLength]{stroke-dasharray:1}.pxi-git-rebase .e{transform-box:view-box;transform-origin:20px 18.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitRebase = forwardRef(function IconGitRebase2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-rebase", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-rebase ${className}` : "pxi pxi-git-rebase",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 5.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M9 5.5H13.5A4 4 0 0 1 17.5 9.5V11" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M15.1 9.6L17.22 11.72A0.4 0.4 0 0 0 17.78 11.72L19.9 9.6" }),
          /* @__PURE__ */ jsx("path", { d: "M3 18.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0ZM8 18.5H15" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15 18.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M20 18.5H22.25" })
        ]
      }
    )
  ] });
});
export {
  IconGitRebase
};
