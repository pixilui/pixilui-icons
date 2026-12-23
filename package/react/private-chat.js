/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-private-chat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-private-chat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-private-chat .s{animation:pxi-private-chat-s .95s}@keyframes pxi-private-chat-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-2.4px) rotate(-14deg)}38%{transform:translateY(-2.4px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-private-chat .b{animation:pxi-private-chat-b .95s}@keyframes pxi-private-chat-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-.6px) rotate(-6deg)}38%{transform:translateX(-.6px) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(.6px) rotate(2deg) scale(.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-private-chat .k{animation:pxi-private-chat-k .95s}@keyframes pxi-private-chat-k{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.6px) scale(1.12,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}}.pxi-private-chat .s{transform-box:view-box;transform-origin:19.65px 15.75px}.pxi-private-chat .b{transform-box:view-box;transform-origin:4px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPrivateChat = forwardRef(function IconPrivateChat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-private-chat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-private-chat ${className}` : "pxi pxi-private-chat",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.5 18.25H8.25L4.05 21.4A.85 .85 0 0 1 2.75 20.7V8A5 5 0 0 1 7.75 3H16.25A5 5 0 0 1 21.25 8V10" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M13.9 18.05A1.8 1.8 0 0 1 15.7 16.25L19.6 16.25A1.8 1.8 0 0 1 21.4 18.05L21.4 19.7A1.8 1.8 0 0 1 19.6 21.5L15.7 21.5A1.8 1.8 0 0 1 13.9 19.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.65 16.25V15A2 2 0 0 1 19.65 15V16.25" })
        ]
      }
    )
  ] });
});
export {
  IconPrivateChat
};
