/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-worktree{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-worktree *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-worktree .a{animation:pxi-worktree-a 1.15s}@keyframes pxi-worktree-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(3px) scale(.4)}24%{transform:translateY(3px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-.8px) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-worktree .l{animation:pxi-worktree-l 1.15s}@keyframes pxi-worktree-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(4px,4px) scale(.2)}34%{transform:translate(4px,4px) scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-.8px) scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-worktree .r{animation:pxi-worktree-r 1.15s}@keyframes pxi-worktree-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(-4px,4px) scale(.2)}42%{transform:translate(-4px,4px) scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(.8px) scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-worktree .t{animation:pxi-worktree-t 1.15s}@keyframes pxi-worktree-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1,.76)}24%{transform:scale(1,.76);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1,1.05)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-worktree .b{animation:pxi-worktree-b 1.15s}@keyframes pxi-worktree-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.4,.4)}32%{transform:scale(.4,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.05)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-worktree .g{animation:pxi-worktree-g 1.15s}@keyframes pxi-worktree-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.08,1)}70%{transform:none}}}.pxi-worktree .t{transform-box:view-box;transform-origin:12px 21.5px}.pxi-worktree .b{transform-box:view-box;transform-origin:12px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWorktree = forwardRef(function IconWorktree2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-worktree", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-worktree ${className}` : "pxi pxi-worktree",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M12 21.5V9.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 18C8 18 5.5 17 5.5 14.5M12 15.5C16 15.5 18.5 14.6 18.5 12.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.75 5.75a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3 12a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16 9.75a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "g", d: "M8 21.5H16" })
        ]
      }
    )
  ] });
});
export {
  IconWorktree
};
