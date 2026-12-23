/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-pull{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-pull *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-pull .a{animation:pxi-git-pull-a .9s}@keyframes pxi-git-pull-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(7px) scale(.6);opacity:0}35%{transform:translateY(-10px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{opacity:1}54%{transform:translateY(2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.8px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-pull .c{animation:pxi-git-pull-c .9s}@keyframes pxi-git-pull-c{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(3px) scale(1.2,.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-.6px)}52%{transform:translateY(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(3px) scale(1.2,.75);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(-.8px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-pull .l{animation:pxi-git-pull-l .9s}@keyframes pxi-git-pull-l{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(-.4px)}94%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitPull = forwardRef(function IconGitPull2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-pull", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-pull ${className}` : "pxi pxi-git-pull",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3 18.75H8M16 18.75H21" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9 18.75a3 3 0 1 1 6 0a3 3 0 1 1 -6 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 2.75L12 11.75M8 8.25L11.36 11.61A0.9 0.9 0 0 0 12.64 11.61L16 8.25" })
        ]
      }
    )
  ] });
});
export {
  IconGitPull
};
