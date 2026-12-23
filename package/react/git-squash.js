/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-squash{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-squash *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-squash .a{animation:pxi-git-squash-a .95s}@keyframes pxi-git-squash-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(3.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.5px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-squash .b{animation:pxi-git-squash-b .95s}@keyframes pxi-git-squash-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(-3.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(.5px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-squash .n{animation:pxi-git-squash-n .95s}@keyframes pxi-git-squash-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.92,1.18)}28%{transform:scale(.92,1.18);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:scale(1.3,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(.95,1.08)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-squash .l{animation:pxi-git-squash-l .95s}@keyframes pxi-git-squash-l{0%,30%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:scale(1.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitSquash = forwardRef(function IconGitSquash2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-squash", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-squash ${className}` : "pxi pxi-git-squash",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2.25 12H8.5M15.5 12H21.75" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M9 12a3 3 0 1 1 6 0a3 3 0 1 1 -6 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 1.75L12 5M9.6 3L11.72 5.12A0.4 0.4 0 0 0 12.28 5.12L14.4 3" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 22.25L12 19M9.6 21L11.72 18.88A0.4 0.4 0 0 1 12.28 18.88L14.4 21" })
        ]
      }
    )
  ] });
});
export {
  IconGitSquash
};
