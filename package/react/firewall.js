/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-firewall{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-firewall *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-firewall .a{animation:pxi-firewall-a .9s}@keyframes pxi-firewall-a{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}23%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-firewall .b{animation:pxi-firewall-b .9s}@keyframes pxi-firewall-b{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,32%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}33%{opacity:1}55%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-firewall .c{animation:pxi-firewall-c .9s}@keyframes pxi-firewall-c{0%,3%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}17%{stroke-dashoffset:-1;opacity:1}17.1%,42%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-firewall .d{animation:pxi-firewall-d .9s}@keyframes pxi-firewall-d{0%,1%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}15%{stroke-dashoffset:-1;opacity:1}15.1%,52%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}53%{opacity:1}77%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-firewall .e{animation:pxi-firewall-e .9s}@keyframes pxi-firewall-e{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,62%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}63%{opacity:1}88%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-firewall .s{animation:pxi-firewall-s .9s}@keyframes pxi-firewall-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.97)}60%{transform:scale(.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.03)}96%{transform:none}}}.pxi-firewall [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFirewall = forwardRef(function IconFirewall2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-firewall", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-firewall ${className}` : "pxi pxi-firewall",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M3 15H21" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M12 21V15" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M7.75 15V9" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M16.25 15V9" }),
          /* @__PURE__ */ jsx("path", { className: "d", pathLength: "1", d: "M21 9H3" }),
          /* @__PURE__ */ jsx("path", { className: "e", pathLength: "1", d: "M12 9V3" })
        ]
      }
    )
  ] });
});
export {
  IconFirewall
};
