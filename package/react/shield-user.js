/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shield-user{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shield-user *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shield-user .h{animation:pxi-shield-user-h .95s}@keyframes pxi-shield-user-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(8px) scale(.4);opacity:0}30%{transform:translateY(8px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}56%{transform:translateY(-1.4px) scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}70%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shield-user .b{animation:pxi-shield-user-b .95s}@keyframes pxi-shield-user-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.3,0)}28%{transform:scale(.3,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.14,1.25)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shield-user .s{animation:pxi-shield-user-s .95s}@keyframes pxi-shield-user-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.04,.94)}28%{transform:scale(1.04,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.98,1.04)}72%{transform:none}}}.pxi-shield-user .b{transform-box:view-box;transform-origin:12px 16.4px}.pxi-shield-user .s{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShieldUser = forwardRef(function IconShieldUser2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shield-user", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shield-user ${className}` : "pxi pxi-shield-user",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 2.4C12.35 2.4 12.7 2.47 13 2.6L18.4 4.75A2.25 2.25 0 0 1 19.8 6.85V11.5C19.8 16.3 16.9 19.5 13 21.3A2.3 2.3 0 0 1 11 21.3C7.1 19.5 4.2 16.3 4.2 11.5V6.85A2.25 2.25 0 0 1 5.6 4.75L11 2.6C11.3 2.47 11.65 2.4 12 2.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M9.7 9.1a2.3 2.3 0 1 1 4.6 0a2.3 2.3 0 1 1 -4.6 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.9 16.4C8.3 14.4 9.9 13.6 12 13.6C14.1 13.6 15.7 14.4 16.1 16.4" })
        ]
      }
    )
  ] });
});
export {
  IconShieldUser
};
