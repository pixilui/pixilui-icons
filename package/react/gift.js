/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gift{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gift *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gift .b{animation:pxi-gift-b .85s}@keyframes pxi-gift-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(.97,1.05)}60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.04,.92)}86%{transform:scale(.99,1.01)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gift .l{animation:pxi-gift-l .85s}@keyframes pxi-gift-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-5px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.9px) rotate(1.5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gift .x{animation:pxi-gift-x .85s}@keyframes pxi-gift-x{16%{transform:scale(1.06,.85)}42%{transform:scale(.9,1.12) rotate(14deg)}64%{transform:scale(1.1,.8)}80%{transform:scale(.97,1.06)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gift .y{animation:pxi-gift-y .85s}@keyframes pxi-gift-y{16%{transform:scale(1.06,.85)}42%{transform:scale(.9,1.12) rotate(-14deg)}64%{transform:scale(1.1,.8)}80%{transform:scale(.97,1.06)}}}.pxi-gift .b{transform-box:view-box;transform-origin:12px 21.25px}.pxi-gift .l{transform-box:view-box;transform-origin:12px 9.7px}.pxi-gift .x{transform-box:view-box;transform-origin:12px 7.5px}.pxi-gift .y{transform-box:view-box;transform-origin:12px 7.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGift = forwardRef(function IconGift2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gift", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gift ${className}` : "pxi pxi-gift",
        children: [
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M4.25 11.9V17.6A3.65 3.65 0 0 0 7.9 21.25H16.1A3.65 3.65 0 0 0 19.75 17.6V11.9M12 11.9V21.25" }) }),
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.6 9.2A1.7 1.7 0 0 1 4.3 7.5L19.7 7.5A1.7 1.7 0 0 1 21.4 9.2L21.4 10.2A1.7 1.7 0 0 1 19.7 11.9L4.3 11.9A1.7 1.7 0 0 1 2.6 10.2Z" }),
            /* @__PURE__ */ jsx("path", { className: "x", d: "M12 7.5C11.7 4.6 10 2.5 7.9 2.5C6.4 2.5 5.4 3.5 5.4 4.9C5.4 6.6 6.8 7.5 8.6 7.5" }),
            /* @__PURE__ */ jsx("path", { className: "y", d: "M12 7.5C12.3 4.6 14 2.5 16.1 2.5C17.6 2.5 18.6 3.5 18.6 4.9C18.6 6.6 17.2 7.5 15.4 7.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconGift
};
