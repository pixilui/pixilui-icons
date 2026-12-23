/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tulip{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tulip *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tulip .h{animation:pxi-tulip-h 1.1s}@keyframes pxi-tulip-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(.8px) scale(.55,.92)}32%{transform:translateY(.8px) scale(.55,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1.14,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:scale(.98)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tulip .t{animation:pxi-tulip-t 1.1s}@keyframes pxi-tulip-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-tulip .t{transform-box:view-box;transform-origin:12px 21.75px}.pxi-tulip .h{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTulip = forwardRef(function IconTulip2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tulip", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-tulip ${className}` : "pxi pxi-tulip",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 13V21.75M12 21.5C9.25 21.5 6.75 19.5 6.25 16.5C9.25 16.5 11.75 18.5 12 21.5" }),
          /* @__PURE__ */ jsx("g", { className: "h", children: /* @__PURE__ */ jsx("path", { d: "M12 13A5 5 0 0 1 7 8V3.4C8.6 3.6 9.7 4.4 10.4 5.5L12 2.25L13.6 5.5C14.3 4.4 15.4 3.6 17 3.4V8A5 5 0 0 1 12 13Z" }) })
        ] })
      }
    )
  ] });
});
export {
  IconTulip
};
