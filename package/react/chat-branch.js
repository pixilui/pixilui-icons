/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chat-branch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chat-branch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-branch .a{animation:pxi-chat-branch-a .95s}@keyframes pxi-chat-branch-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1.16)}54%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-branch .l{animation:pxi-chat-branch-l .95s}@keyframes pxi-chat-branch-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-branch .e{animation:pxi-chat-branch-e .95s}@keyframes pxi-chat-branch-e{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}46%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.18)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-branch .b{animation:pxi-chat-branch-b .95s}@keyframes pxi-chat-branch-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:none}}}.pxi-chat-branch [pathLength]{stroke-dasharray:1}.pxi-chat-branch .b{transform-box:view-box;transform-origin:4px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChatBranch = forwardRef(function IconChatBranch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chat-branch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chat-branch ${className}` : "pxi pxi-chat-branch",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.5 18.25H8.25L4.05 21.4A.85 .85 0 0 1 2.75 20.7V8A5 5 0 0 1 7.75 3H16.25A5 5 0 0 1 21.25 8V11.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7.25 10.6a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M10.25 10.6H11.5A5.75 5.75 0 0 1 17.25 16.35" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M15.15 18.6a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconChatBranch
};
