/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-browser-lock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-browser-lock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-lock .l{animation:pxi-browser-lock-l .9s}@keyframes pxi-browser-lock-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(1px) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.6px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-lock .s{animation:pxi-browser-lock-s .9s}@keyframes pxi-browser-lock-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-2.2px) rotate(-13deg)}34%{transform:translateY(-2.2px) rotate(-13deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-lock .w{animation:pxi-browser-lock-w .9s}@keyframes pxi-browser-lock-w{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(1.2px) rotate(2.5deg) scale(1.01,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(-.4px)}82%{transform:none}}}.pxi-browser-lock .s{transform-box:view-box;transform-origin:19.6px 16.5px}.pxi-browser-lock .w{transform-box:view-box;transform-origin:3px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrowserLock = forwardRef(function IconBrowserLock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-browser-lock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-browser-lock ${className}` : "pxi pxi-browser-lock",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 20.5L7 20.5A4.5 4.5 0 0 1 2.5 16L2.5 8A4.5 4.5 0 0 1 7 3.5L17 3.5A4.5 4.5 0 0 1 21.5 8L21.5 10.5M2.5 9H21.5" }),
            /* @__PURE__ */ jsx("path", { d: "M5.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6 6.25L6.01 6.25M8.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 6.25L9.01 6.25" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.85 18.3A1.8 1.8 0 0 1 15.65 16.5L19.55 16.5A1.8 1.8 0 0 1 21.35 18.3L21.35 19.95A1.8 1.8 0 0 1 19.55 21.75L15.65 21.75A1.8 1.8 0 0 1 13.85 19.95Z" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M15.6 16.5V15.25A2 2 0 0 1 19.6 15.25V16.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconBrowserLock
};
