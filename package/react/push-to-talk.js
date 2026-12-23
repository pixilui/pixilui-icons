/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-push-to-talk{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-push-to-talk *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-push-to-talk .k{animation:pxi-push-to-talk-k 1.1s}@keyframes pxi-push-to-talk-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(2.4px) scale(1.1,.5)}70%{transform:translateY(2.4px) scale(1.1,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-.7px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-push-to-talk .a{animation:pxi-push-to-talk-a 1.1s}@keyframes pxi-push-to-talk-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-1.4px);opacity:0}15%,22%{transform:translateY(4px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{opacity:1}42%{transform:translateY(-2.4px) scale(1.4);opacity:0}43%,48%{transform:translateY(4px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{opacity:1}74%{transform:scale(1.08)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-push-to-talk .b{animation:pxi-push-to-talk-b 1.1s}@keyframes pxi-push-to-talk-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(-1.4px);opacity:0}13%,28%{transform:translateY(6px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}48%{transform:translateY(-1.4px) scale(1.2);opacity:0}49%,58%{transform:translateY(6px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}65%{opacity:1}84%{transform:scale(1.06)}97%{transform:none}}}.pxi-push-to-talk .k{transform-box:view-box;transform-origin:12px 14.5px}.pxi-push-to-talk .a{transform-box:view-box;transform-origin:12px 9.5px}.pxi-push-to-talk .b{transform-box:view-box;transform-origin:12px 9.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPushToTalk = forwardRef(function IconPushToTalk2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-push-to-talk", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-push-to-talk ${className}` : "pxi pxi-push-to-talk",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 17.75A3.25 3.25 0 0 1 6.75 14.5L17.25 14.5A3.25 3.25 0 0 1 20.5 17.75L20.5 17.75A3.25 3.25 0 0 1 17.25 21L6.75 21A3.25 3.25 0 0 1 3.5 17.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M8.25 14.5V13A2 2 0 0 1 10.25 11H13.75A2 2 0 0 1 15.75 13V14.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.25 7.6A3.9 3.9 0 0 1 14.75 7.6" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.4 4.75A7.9 7.9 0 0 1 17.6 4.75" })
        ]
      }
    )
  ] });
});
export {
  IconPushToTalk
};
