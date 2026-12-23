/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-push{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-push *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-push .a{animation:pxi-git-push-a .9s}@keyframes pxi-git-push-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.4px) scale(1.05,.9);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-9px);opacity:0}35%{transform:translateY(9px) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translateY(-1.8px)}84%{transform:translateY(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-push .c{animation:pxi-git-push-c .9s}@keyframes pxi-git-push-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.6px) scale(1.15,.75);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-6px) scale(.9,1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(1px) scale(1.06,.92)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-push .l{animation:pxi-git-push-l .9s}@keyframes pxi-git-push-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.2px)}34%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(.6px)}78%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitPush = forwardRef(function IconGitPush2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-push", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-push ${className}` : "pxi pxi-git-push",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3 18.75H8M16 18.75H21" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9 18.75a3 3 0 1 1 6 0a3 3 0 1 1 -6 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 12.25L12 3.25M8 6.75L11.36 3.39A0.9 0.9 0 0 1 12.64 3.39L16 6.75" })
        ]
      }
    )
  ] });
});
export {
  IconGitPush
};
