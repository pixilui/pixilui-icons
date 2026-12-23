/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-commit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-commit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-commit .a{animation:pxi-git-commit-a .8s}@keyframes pxi-git-commit-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,14%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}15%{opacity:1}34%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-commit .b{animation:pxi-git-commit-b .8s}@keyframes pxi-git-commit-b{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-commit .c{animation:pxi-git-commit-c .8s}@keyframes pxi-git-commit-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.5)}32%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(.8px) scale(1.2)}72%{transform:translateX(-.2px) scale(.96)}}}.pxi-git-commit [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitCommit = forwardRef(function IconGitCommit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-commit", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-commit ${className}` : "pxi pxi-git-commit",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M2 12H8" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M16 12H22" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8 12a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconGitCommit
};
