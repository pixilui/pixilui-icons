/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-query{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-query *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-query .d{animation:pxi-query-led .9s calc(var(--i)*130ms) both}@keyframes pxi-query-led{0%{transform:scale(0);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}22%{transform:scale(1.6)}34%{transform:none}48%,72%{opacity:.1}60%,84%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-query .r{animation:pxi-redraw .6s linear calc(var(--i)*130ms)}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-query .b{animation:pxi-query-b .6s}@keyframes pxi-query-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(.93)}65%{transform:scale(1.02)}}:is([data-working],[aria-busy=true]) .pxi-query .d{animation:pxi-query-blink .9s steps(1) calc(var(--i)*.45s) infinite}@keyframes pxi-query-blink{50%{opacity:.15}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-query .r{stroke-dasharray:1}[data-pxi-paused] .pxi-query *{animation-play-state:paused!important}[data-state=waiting]{--pxi-re:0;--pxi-wa:1;--pxi-wo:0;--pxi-do:0;--pxi-fa:0}[data-state=working]{--pxi-re:0;--pxi-wa:0;--pxi-wo:1;--pxi-do:0;--pxi-fa:0}[data-state=done]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:1;--pxi-fa:0}[data-state=failed]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:0;--pxi-fa:1}.pxi-query .all,.pxi-query .do,.pxi-query .dofa,.pxi-query .fa,.pxi-query .wa,.pxi-query .wo{opacity:0}svg.pxi-query .all{opacity:calc(1 - var(--pxi-re,1))}svg.pxi-query .do{opacity:var(--pxi-do,0)}svg.pxi-query .dofa{opacity:calc(var(--pxi-do,0) + var(--pxi-fa,0))}svg.pxi-query .fa{opacity:var(--pxi-fa,0)}svg.pxi-query .wa{opacity:var(--pxi-wa,0)}svg.pxi-query .wo{opacity:var(--pxi-wo,0)}.pxi-query .q0{opacity:var(--pxi-re,1)}.pxi-query .qd{stroke-dasharray:var(--d) var(--g)}.pxi-query .qr{stroke-dasharray:0.78 0.22;stroke-dashoffset:.99}.pxi-query :is(.qo,.qy,.qn){stroke-dasharray:1}.pxi-query .z{transform-box:view-box;transform-origin:12px 21.65px}@media (prefers-reduced-motion:no-preference){.pxi-query :is(.q0,.all,.do,.dofa,.fa,.wa,.wo){transition:opacity .18s}[data-state=working] .pxi-query .qr{animation:pxi-query-qr 1.9s linear infinite}@keyframes pxi-query-qr{from{stroke-dashoffset:1.99}}:is([data-state=done],[data-state=failed]) .pxi-query .qo{animation:pxi-query-qo .42s cubic-bezier(.23,1,.32,1)}@keyframes pxi-query-qo{from{stroke-dashoffset:0.22}}[data-state=done] .pxi-query .qy{animation:pxi-query-qy .34s cubic-bezier(.23,1,.32,1) .16s both}[data-state=failed] .pxi-query .qn{animation:pxi-query-qy .22s cubic-bezier(.23,1,.32,1) calc(.14s + var(--i)*110ms) both}@keyframes pxi-query-qy{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}[data-state=working] .pxi-query .s{animation:pxi-query-wo-s 1.9s infinite}@keyframes pxi-query-wo-s{0%{transform:translateY(-4.4px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{opacity:1}50%{transform:translateY(4.6px);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{opacity:1}100%{transform:translateY(-4.4px);opacity:0}}[data-state=done] .pxi-query .z{animation:pxi-query-do-z .62s}@keyframes pxi-query-do-z{0%{transform:scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.98,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1,1)}}[data-state=failed] .pxi-query .z{animation:pxi-query-fa-z .56s}@keyframes pxi-query-fa-z{0%{animation-timing-function:ease-in-out}25%{transform:translateX(-1.2px);animation-timing-function:ease-in-out}50%{transform:translateX(1px);animation-timing-function:ease-in-out}75%{transform:translateX(-.5px);animation-timing-function:ease-in-out}100%{transform:translateX(0)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconQuery = forwardRef(function IconQuery2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-query", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-query ${className}` : "pxi pxi-query",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "q0", children: [
            /* @__PURE__ */ jsx("path", { className: "b", d: "M3.75 5.25A8.25 2.9 0 1 1 20.25 5.25A8.25 2.9 0 1 1 3.75 5.25ZM3.75 5.25V18.75A8.25 2.9 0 0 0 20.25 18.75V5.25M3.75 12A8.25 2.9 0 0 0 20.25 12" }),
            /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "0" }, d: "M11.25 11.4L15.75 11.4" }),
            /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "1" }, d: "M11.25 18.1L15.75 18.1" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M7.6 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.9 11L7.91 11" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M7.6 17.7a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.9 17.7L7.91 17.7" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "z", children: [
            /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "9", style: { "--d": "0.6", "--g": "0.4" }, d: "M3.75 5.25V18.75A8.25 2.9 0 0 0 20.25 18.75V5.25A8.25 2.9 0 0 0 3.75 5.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M3.75 5.25V18.75A8.25 2.9 0 0 0 20.25 18.75V5.25A8.25 2.9 0 0 0 3.75 5.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M3.75 5.25V18.75A8.25 2.9 0 0 0 20.25 18.75V5.25A8.25 2.9 0 0 0 3.75 5.25Z" }),
            /* @__PURE__ */ jsx("g", { className: "all", children: /* @__PURE__ */ jsx("path", { d: "M3.75 5.25A8.25 2.9 0 0 0 20.25 5.25" }) })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "wo", children: /* @__PURE__ */ jsx("path", { className: "s", d: "M3.75 12A8.25 2.9 0 0 0 20.25 12" }) }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { className: "qy", pathLength: "1", d: "M8.4 15.1L10.69 17.3A0.4 0.4 0 0 0 11.27 17.27L15.6 12" }) }),
          /* @__PURE__ */ jsxs("g", { className: "fa", children: [
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "0" }, d: "M9.7 12.6L14.3 17.2" }),
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "1" }, d: "M14.3 12.6L9.7 17.2" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconQuery
};
