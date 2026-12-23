/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-fork{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-fork *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-fork .a{animation:pxi-git-fork-a .95s}@keyframes pxi-git-fork-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}22%{transform:translateY(-3px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(0) scale(1.25)}58%{transform:scale(.96)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-fork .s{animation:pxi-git-fork-s .95s}@keyframes pxi-git-fork-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,32%{stroke-dashoffset:1;opacity:0;animation-timing-function:linear}33%{opacity:1}42%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-fork .l{animation:pxi-git-fork-l .95s}@keyframes pxi-git-fork-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,42%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-fork .r{animation:pxi-git-fork-r .95s}@keyframes pxi-git-fork-r{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,42%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-fork .b{animation:pxi-git-fork-b .95s}@keyframes pxi-git-fork-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}52%{transform:translate(6.2px,7px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translate(-.5px,-.6px) scale(1.2)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-fork .c{animation:pxi-git-fork-c .95s}@keyframes pxi-git-fork-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}52%{transform:translate(-6.2px,7px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translate(.5px,-.6px) scale(1.2)}92%{transform:none}}}.pxi-git-fork [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitFork = forwardRef(function IconGitFork2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-fork", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-fork ${className}` : "pxi pxi-git-fork",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.25 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M12 16V12" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M12 12H9.75A4 4 0 0 1 5.75 8" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M12 12H14.25A4 4 0 0 0 18.25 8" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M15.5 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconGitFork
};
