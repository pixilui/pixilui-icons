/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mcp{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mcp *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=connected],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-mcp .s{animation:pxi-draw .4s cubic-bezier(.23,1,.32,1) calc(var(--i)*110ms) both}:is([data-state=connected],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-mcp .g{animation:pxi-mcp-g .75s cubic-bezier(.23,1,.32,1)}@keyframes pxi-mcp-g{40%{transform:scale(.9) rotate(-8deg)}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-mcp .s{stroke-dasharray:1}[data-state=waiting]{--pxi-re:0;--pxi-wa:1;--pxi-wo:0;--pxi-do:0;--pxi-fa:0}[data-state=working]{--pxi-re:0;--pxi-wa:0;--pxi-wo:1;--pxi-do:0;--pxi-fa:0}[data-state=done]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:1;--pxi-fa:0}[data-state=failed]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:0;--pxi-fa:1}.pxi-mcp .do,.pxi-mcp .dofa,.pxi-mcp .fa,.pxi-mcp .wa,.pxi-mcp .wawo,.pxi-mcp .wo{opacity:0}svg.pxi-mcp .do{opacity:var(--pxi-do,0)}svg.pxi-mcp .dofa{opacity:calc(var(--pxi-do,0) + var(--pxi-fa,0))}svg.pxi-mcp .fa{opacity:var(--pxi-fa,0)}svg.pxi-mcp .wa{opacity:var(--pxi-wa,0)}svg.pxi-mcp .wawo{opacity:calc(var(--pxi-wa,0) + var(--pxi-wo,0))}svg.pxi-mcp .wo{opacity:var(--pxi-wo,0)}.pxi-mcp .q0{opacity:var(--pxi-re,1)}.pxi-mcp .qd{stroke-dasharray:var(--d) var(--g)}.pxi-mcp .qr{stroke-dasharray:0.64 0.36;stroke-dashoffset:.99}.pxi-mcp :is(.qo,.qy,.qn){stroke-dasharray:1}.pxi-mcp .sm{transform-box:view-box;transform-origin:2.5px 2.5px}.pxi-mcp .sm{transform:scale(.86);stroke-width:calc(var(--pxi-stroke,1.5)/.86)}@media (prefers-reduced-motion:no-preference){.pxi-mcp :is(.q0,.do,.dofa,.fa,.wa,.wawo,.wo){transition:opacity .18s}[data-state=working] .pxi-mcp .qr{animation:pxi-mcp-qr 1.6s linear infinite}@keyframes pxi-mcp-qr{from{stroke-dashoffset:1.99}}:is([data-state=done],[data-state=failed]) .pxi-mcp .qo{animation:pxi-mcp-qo .42s cubic-bezier(.23,1,.32,1)}@keyframes pxi-mcp-qo{from{stroke-dashoffset:0.36}}[data-state=done] .pxi-mcp .qy{animation:pxi-mcp-qy .34s cubic-bezier(.23,1,.32,1) .16s both}[data-state=failed] .pxi-mcp .qn{animation:pxi-mcp-qy .22s cubic-bezier(.23,1,.32,1) calc(.14s + var(--i)*110ms) both}@keyframes pxi-mcp-qy{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}[data-state=done] .pxi-mcp .z{animation:pxi-mcp-do-z .65s}@keyframes pxi-mcp-do-z{0%{transform:scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:scale(.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}[data-state=failed] .pxi-mcp .z{animation:pxi-mcp-fa-z .56s}@keyframes pxi-mcp-fa-z{0%{animation-timing-function:ease-in-out}25%{transform:rotate(-6deg);animation-timing-function:ease-in-out}50%{transform:rotate(5deg);animation-timing-function:ease-in-out}75%{transform:rotate(-2deg);animation-timing-function:ease-in-out}100%{transform:rotate(0deg)}}}[data-pxi-paused] .pxi-mcp *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMcp = forwardRef(function IconMcp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mcp", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mcp ${className}` : "pxi pxi-mcp",
        children: [
          /* @__PURE__ */ jsx("g", { className: "q0", children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
            /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "0" }, d: "M3.5 11.75L11.6 3.65A2.85 2.85 0 0 1 15.63 7.68L9.5 13.81" }),
            /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "1" }, d: "M15.63 7.68A2.85 2.85 0 0 1 19.66 11.71L12.7 18.67A1 1 0 0 0 12.7 20.08L14 21.4" }),
            /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "2" }, d: "M17.6 9.7L11.4 15.9A2.85 2.85 0 0 1 7.37 11.87L13.6 5.65" })
          ] }) }),
          /* @__PURE__ */ jsxs("g", { className: "wawo", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.5 11.75L11.6 3.65A2.85 2.85 0 0 1 15.63 7.68L9.5 13.81" }),
            /* @__PURE__ */ jsx("path", { d: "M17.6 9.7L11.4 15.9A2.85 2.85 0 0 1 7.37 11.87L13.6 5.65" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "3.45", style: { "--d": "0.45", "--g": "0.55" }, d: "M15.63 7.68A2.85 2.85 0 0 1 19.66 11.71L12.7 18.67A1 1 0 0 0 12.7 20.08L14 21.4" }),
          /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M15.63 7.68A2.85 2.85 0 0 1 19.66 11.71L12.7 18.67A1 1 0 0 0 12.7 20.08L14 21.4" }),
          /* @__PURE__ */ jsx("g", { className: "sm", children: /* @__PURE__ */ jsxs("g", { className: "z", children: [
            /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M3.5 11.75L11.6 3.65A2.85 2.85 0 0 1 15.63 7.68L9.5 13.81" }),
            /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M15.63 7.68A2.85 2.85 0 0 1 19.66 11.71L12.7 18.67A1 1 0 0 0 12.7 20.08L14 21.4" }),
            /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M17.6 9.7L11.4 15.9A2.85 2.85 0 0 1 7.37 11.87L13.6 5.65" })
          ] }) }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { className: "qy", pathLength: "1", d: "M15.06 18.68L17.09 20.63A0.4 0.4 0 0 0 17.67 20.6L21.54 15.89" }) }),
          /* @__PURE__ */ jsxs("g", { className: "fa", children: [
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "0" }, d: "M16.3 16.3L20.5 20.5" }),
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "1" }, d: "M20.5 16.3L16.3 20.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconMcp
};
