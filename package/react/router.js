/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-router{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-router *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-router .a{animation:pxi-router-a .95s}@keyframes pxi-router-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-32deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-router .b{animation:pxi-router-b .95s}@keyframes pxi-router-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(32deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-router .d{animation:pxi-router-d .42s calc(var(--i)*130ms)}@keyframes pxi-router-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-.6px) scale(1.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-router .w{animation:pxi-router-w .95s}@keyframes pxi-router-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-3px) scale(1.3);opacity:0}17%,34%{transform:translateY(3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}66%{transform:translateY(-.8px) scale(1.15)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-router .f{animation:pxi-router-f .95s}@keyframes pxi-router-f{0%,18%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(.8px) scale(1.02,.92)}52%{transform:none}}}.pxi-router .a{transform-box:view-box;transform-origin:7px 13.25px}.pxi-router .b{transform-box:view-box;transform-origin:17px 13.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRouter = forwardRef(function IconRouter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-router", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-router ${className}` : "pxi pxi-router",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 16A2.75 2.75 0 0 1 5.25 13.25L18.75 13.25A2.75 2.75 0 0 1 21.5 16L21.5 17.75A2.75 2.75 0 0 1 18.75 20.5L5.25 20.5A2.75 2.75 0 0 1 2.5 17.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 13.25V6" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17 13.25V6" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M6.45 16.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.75 16.9L6.76 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M9.7 16.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10 16.9L10.01 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M12.95 16.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM13.25 16.9L13.26 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M10.1 6.9A2.75 2.75 0 0 1 13.9 6.9M8.9 3.7A6 6 0 0 1 15.1 3.7" })
        ]
      }
    )
  ] });
});
export {
  IconRouter
};
