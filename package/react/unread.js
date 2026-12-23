/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-unread{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-unread *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-unread .d{animation:pxi-unread-d 1.05s}@keyframes pxi-unread-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.2)}24%{transform:scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-unread .m{animation:pxi-unread-m 1.05s}@keyframes pxi-unread-m{0%,24%{transform:none;animation-timing-function:ease-in-out}32%{transform:rotate(-6deg);animation-timing-function:ease-in-out}40%{transform:rotate(6deg);animation-timing-function:ease-in-out}48%{transform:rotate(-5deg);animation-timing-function:ease-in-out}56%{transform:rotate(4deg);animation-timing-function:ease-in-out}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-unread .f{animation:pxi-unread-f 1.05s}@keyframes pxi-unread-f{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(1px) scale(1,1.2)}70%{transform:none}}}.pxi-unread .m{transform-box:view-box;transform-origin:12px 19.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUnread = forwardRef(function IconUnread2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-unread", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-unread ${className}` : "pxi pxi-unread",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.75 4.5L7 4.5A4.5 4.5 0 0 0 2.5 9L2.5 15A4.5 4.5 0 0 0 7 19.5L17 19.5A4.5 4.5 0 0 0 21.5 15L21.5 11.25" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M6.25 9.25L11.29 12.97A1.2 1.2 0 0 0 12.71 12.98L15 11.3" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M16.4 5.75a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconUnread
};
