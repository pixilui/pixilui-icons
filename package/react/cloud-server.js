/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cloud-server{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud-server *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-server .s{animation:pxi-cloud-server-s .9s}@keyframes pxi-cloud-server-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-.6px) scale(.98,1.08)}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-server .d{animation:pxi-cloud-server-d .9s}@keyframes pxi-cloud-server-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(9px) scale(1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(0)}100%{transform:translateX(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-server .l{animation:pxi-cloud-server-l .9s}@keyframes pxi-cloud-server-l{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{stroke-dashoffset:1;opacity:1}23%,28%{stroke-dashoffset:1;opacity:0}29%{opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-server .c{animation:pxi-cloud-server-c .9s}@keyframes pxi-cloud-server-c{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-2.2px) scale(1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(.7px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}}.pxi-cloud-server [pathLength]{stroke-dasharray:1}.pxi-cloud-server .s{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCloudServer = forwardRef(function IconCloudServer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cloud-server", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cloud-server ${className}` : "pxi pxi-cloud-server",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7 11.5A3.75 3.75 0 0 1 6.9 4.1A5.2 5.2 0 0 1 16.9 4.9A3.4 3.4 0 0 1 17 11.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M12 11.5V15.75" }),
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.75 17.85A2.1 2.1 0 0 1 5.85 15.75L18.15 15.75A2.1 2.1 0 0 1 20.25 17.85L20.25 19.4A2.1 2.1 0 0 1 18.15 21.5L5.85 21.5A2.1 2.1 0 0 1 3.75 19.4Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M6.95 18.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.25 18.6L7.26 18.6" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconCloudServer
};
