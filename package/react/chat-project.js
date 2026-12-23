/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chat-project{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chat-project *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-project .b{animation:pxi-chat-project-b 1s}@keyframes pxi-chat-project-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1.4px) scale(.6);opacity:0}24%{transform:translateY(-9px) scale(1.1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{opacity:1}48%{transform:translateY(1.2px) scale(1.05,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-1px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-project .f{animation:pxi-chat-project-f 1s}@keyframes pxi-chat-project-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:skewX(-3deg)}40%{transform:skewX(-3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(1px) skewX(0deg) scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.4px)}84%{transform:none}}}.pxi-chat-project .f{transform-box:view-box;transform-origin:12px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChatProject = forwardRef(function IconChatProject2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chat-project", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chat-project ${className}` : "pxi pxi-chat-project",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 17V7A3.25 3.25 0 0 1 5.75 3.75H8.4A2.5 2.5 0 0 1 10.4 4.75L11.35 6H18.25A3.25 3.25 0 0 1 21.5 9.25V17A3.5 3.5 0 0 1 18 20.5H6A3.5 3.5 0 0 1 2.5 17Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.25 11.9A1.9 1.9 0 0 1 10.15 10H13.85A1.9 1.9 0 0 1 15.75 11.9V12.9A1.9 1.9 0 0 1 13.85 14.8H11.7L10 16.3A.5 .5 0 0 1 9.2 15.9V14.55A1.9 1.9 0 0 1 8.25 12.9Z" })
        ]
      }
    )
  ] });
});
export {
  IconChatProject
};
