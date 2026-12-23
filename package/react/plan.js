/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-plan{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-plan *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plan .r{animation:pxi-pop0 .36s cubic-bezier(.34,1.56,.64,1) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plan .s{animation:pxi-draw .14s linear .12s both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plan .w{animation:pxi-draw .26s cubic-bezier(.23,1,.32,1) .22s both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plan .k{animation:pxi-pop0 .36s cubic-bezier(.34,1.56,.64,1) calc(.4s + var(--i)*70ms) both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-plan .s,.pxi-plan .w{stroke-dasharray:1}[data-state=waiting]{--pxi-re:0;--pxi-wa:1;--pxi-wo:0;--pxi-do:0;--pxi-fa:0}[data-state=working]{--pxi-re:0;--pxi-wa:0;--pxi-wo:1;--pxi-do:0;--pxi-fa:0}[data-state=done]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:1;--pxi-fa:0}[data-state=failed]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:0;--pxi-fa:1}.pxi-plan .all,.pxi-plan .do,.pxi-plan .dofa,.pxi-plan .fa,.pxi-plan .wa,.pxi-plan .wo{opacity:0}svg.pxi-plan .all{opacity:calc(1 - var(--pxi-re,1))}svg.pxi-plan .do{opacity:var(--pxi-do,0)}svg.pxi-plan .dofa{opacity:calc(var(--pxi-do,0) + var(--pxi-fa,0))}svg.pxi-plan .fa{opacity:var(--pxi-fa,0)}svg.pxi-plan .wa{opacity:var(--pxi-wa,0)}svg.pxi-plan .wo{opacity:var(--pxi-wo,0)}.pxi-plan .q0{opacity:var(--pxi-re,1)}.pxi-plan .qd{stroke-dasharray:var(--d) var(--g)}.pxi-plan .qr{stroke-dasharray:0.7 0.3;stroke-dashoffset:.99}.pxi-plan :is(.qo,.qy,.qn){stroke-dasharray:1}@media (prefers-reduced-motion:no-preference){.pxi-plan :is(.q0,.all,.do,.dofa,.fa,.wa,.wo){transition:opacity .18s}[data-state=working] .pxi-plan .qr{animation:pxi-plan-qr 1.3s linear infinite}@keyframes pxi-plan-qr{from{stroke-dashoffset:1.99}}:is([data-state=done],[data-state=failed]) .pxi-plan .qo{animation:pxi-plan-qo .42s cubic-bezier(.23,1,.32,1)}@keyframes pxi-plan-qo{from{stroke-dashoffset:0.3}}[data-state=done] .pxi-plan .qy{animation:pxi-plan-qy .34s cubic-bezier(.23,1,.32,1) .16s both}[data-state=failed] .pxi-plan .qn{animation:pxi-plan-qy .22s cubic-bezier(.23,1,.32,1) calc(.14s + var(--i)*110ms) both}@keyframes pxi-plan-qy{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}[data-state=done] .pxi-plan .e{animation:pxi-plan-do-e .56s}@keyframes pxi-plan-do-e{0%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}100%{stroke-dashoffset:0;opacity:1}}}[data-pxi-paused] .pxi-plan *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPlan = forwardRef(function IconPlan2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-plan", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-plan ${className}` : "pxi pxi-plan",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "q0", children: [
            /* @__PURE__ */ jsx("path", { className: "r", d: "M8.75 4.15A1.9 1.9 0 0 1 10.65 2.25L13.35 2.25A1.9 1.9 0 0 1 15.25 4.15L15.25 6.35A1.9 1.9 0 0 1 13.35 8.25L10.65 8.25A1.9 1.9 0 0 1 8.75 6.35Z" }),
            /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M12 8.25L12 11.75" }),
            /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "0" }, d: "M12 11.75H8.5A3 3 0 0 0 5.5 14.75V15.75" }),
            /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "1" }, d: "M12 11.75H15.5A3 3 0 0 1 18.5 14.75V15.75" }),
            /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0" }, d: "M2.25 17.65A1.9 1.9 0 0 1 4.15 15.75L6.85 15.75A1.9 1.9 0 0 1 8.75 17.65L8.75 19.85A1.9 1.9 0 0 1 6.85 21.75L4.15 21.75A1.9 1.9 0 0 1 2.25 19.85Z" }),
            /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1" }, d: "M15.25 17.65A1.9 1.9 0 0 1 17.15 15.75L19.85 15.75A1.9 1.9 0 0 1 21.75 17.65L21.75 19.85A1.9 1.9 0 0 1 19.85 21.75L17.15 21.75A1.9 1.9 0 0 1 15.25 19.85Z" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "all", children: /* @__PURE__ */ jsx("path", { d: "M8.75 4.15A1.9 1.9 0 0 1 10.65 2.25L13.35 2.25A1.9 1.9 0 0 1 15.25 4.15L15.25 6.35A1.9 1.9 0 0 1 13.35 8.25L10.65 8.25A1.9 1.9 0 0 1 8.75 6.35Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "4", style: { "--d": "0.36", "--g": "0.64" }, d: "M2.25 17.65A1.9 1.9 0 0 1 4.15 15.75L6.85 15.75A1.9 1.9 0 0 1 8.75 17.65L8.75 19.85A1.9 1.9 0 0 1 6.85 21.75L4.15 21.75A1.9 1.9 0 0 1 2.25 19.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M2.25 17.65A1.9 1.9 0 0 1 4.15 15.75L6.85 15.75A1.9 1.9 0 0 1 8.75 17.65L8.75 19.85A1.9 1.9 0 0 1 6.85 21.75L4.15 21.75A1.9 1.9 0 0 1 2.25 19.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "4", style: { "--d": "0.36", "--g": "0.64" }, d: "M15.25 17.65A1.9 1.9 0 0 1 17.15 15.75L19.85 15.75A1.9 1.9 0 0 1 21.75 17.65L21.75 19.85A1.9 1.9 0 0 1 19.85 21.75L17.15 21.75A1.9 1.9 0 0 1 15.25 19.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M15.25 17.65A1.9 1.9 0 0 1 17.15 15.75L19.85 15.75A1.9 1.9 0 0 1 21.75 17.65L21.75 19.85A1.9 1.9 0 0 1 19.85 21.75L17.15 21.75A1.9 1.9 0 0 1 15.25 19.85Z" }),
          /* @__PURE__ */ jsx("g", { className: "all", children: /* @__PURE__ */ jsx("path", { d: "M12 8.25V11.75M5.5 14.75A3 3 0 0 1 8.5 11.75H15.5A3 3 0 0 1 18.5 14.75" }) }),
          /* @__PURE__ */ jsx("g", { className: "dofa", children: /* @__PURE__ */ jsx("path", { className: "qy", pathLength: "1", d: "M2.64 19.17L4.54 21A0.4 0.4 0 0 0 5.12 20.96L8.76 16.54" }) }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { className: "e", pathLength: "1", d: "M15.44 19.17L17.34 21A0.4 0.4 0 0 0 17.92 20.96L21.56 16.54" }) }),
          /* @__PURE__ */ jsxs("g", { className: "fa", children: [
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "0" }, d: "M16.5 17L20.5 21" }),
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "1" }, d: "M20.5 17L16.5 21" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconPlan
};
