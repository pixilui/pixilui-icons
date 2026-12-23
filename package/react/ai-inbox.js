/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-inbox{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-inbox *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-inbox .s{animation:pxi-ai-inbox-s .85s}@keyframes pxi-ai-inbox-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-2px) rotate(-20deg) scale(1.1);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(8px) scale(.3);opacity:0}37%{transform:translateY(-6px) rotate(-120deg) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{opacity:1}62%{transform:translateY(1.6px) rotate(10deg) scale(1.1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-1px) rotate(0deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-inbox .t{animation:pxi-ai-inbox-t .85s}@keyframes pxi-ai-inbox-t{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(1.4px) scale(1.04,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-.4px)}60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(1px) scale(1.03,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}}.pxi-ai-inbox .t{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiInbox = forwardRef(function IconAiInbox2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-inbox", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-inbox ${className}` : "pxi pxi-ai-inbox",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M2.75 13H7.1A1.75 1.75 0 0 1 8.7 14L9.2 15A1.75 1.75 0 0 0 10.8 16H13.2A1.75 1.75 0 0 0 14.8 15L15.3 14A1.75 1.75 0 0 1 16.9 13H21.25V16.75A4.25 4.25 0 0 1 17 21H7A4.25 4.25 0 0 1 2.75 16.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 2.4Q13.1 5.9 16.6 7Q13.1 8.1 12 11.6Q10.9 8.1 7.4 7Q10.9 5.9 12 2.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiInbox
};
