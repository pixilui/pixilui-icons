/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-generate-image{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-generate-image *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-generate-image .h{animation:pxi-redraw .7s linear}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-generate-image .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 200ms) both}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}.pxi-generate-image .h{stroke-dasharray:1}[data-state=waiting]{--pxi-re:0;--pxi-wa:1;--pxi-wo:0;--pxi-do:0;--pxi-fa:0}[data-state=working]{--pxi-re:0;--pxi-wa:0;--pxi-wo:1;--pxi-do:0;--pxi-fa:0}[data-state=done]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:1;--pxi-fa:0}[data-state=failed]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:0;--pxi-fa:1}.pxi-generate-image .do,.pxi-generate-image .dofa,.pxi-generate-image .fa,.pxi-generate-image .wa,.pxi-generate-image .wo{opacity:0}svg.pxi-generate-image .do{opacity:var(--pxi-do,0)}svg.pxi-generate-image .dofa{opacity:calc(var(--pxi-do,0) + var(--pxi-fa,0))}svg.pxi-generate-image .fa{opacity:var(--pxi-fa,0)}svg.pxi-generate-image .wa{opacity:var(--pxi-wa,0)}svg.pxi-generate-image .wo{opacity:var(--pxi-wo,0)}.pxi-generate-image .q0{opacity:var(--pxi-re,1)}.pxi-generate-image .qd{stroke-dasharray:var(--d) var(--g)}.pxi-generate-image .qr{stroke-dasharray:0.78 0.22;stroke-dashoffset:.99}.pxi-generate-image :is(.qo,.qy,.qn){stroke-dasharray:1}@media (prefers-reduced-motion:no-preference){.pxi-generate-image :is(.q0,.do,.dofa,.fa,.wa,.wo){transition:opacity .18s}[data-state=working] .pxi-generate-image .qr{animation:pxi-generate-image-qr 1.9s linear infinite}@keyframes pxi-generate-image-qr{from{stroke-dashoffset:1.99}}:is([data-state=done],[data-state=failed]) .pxi-generate-image .qo{animation:pxi-generate-image-qo .42s cubic-bezier(.23,1,.32,1)}@keyframes pxi-generate-image-qo{from{stroke-dashoffset:0.22}}[data-state=done] .pxi-generate-image .qy{animation:pxi-generate-image-qy .34s cubic-bezier(.23,1,.32,1) .16s both}[data-state=failed] .pxi-generate-image .qn{animation:pxi-generate-image-qy .22s cubic-bezier(.23,1,.32,1) calc(.14s + var(--i)*110ms) both}@keyframes pxi-generate-image-qy{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}[data-state=working] .pxi-generate-image .h{animation:pxi-generate-image-wo-h 2.2s infinite}@keyframes pxi-generate-image-wo-h{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}48%,82%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{opacity:0}100%{stroke-dashoffset:0;opacity:0}}[data-state=working] .pxi-generate-image .k{animation:pxi-generate-image-wo-k 2.2s infinite}@keyframes pxi-generate-image-wo-k{0%{transform:rotate(0deg) scale(.6);animation-timing-function:ease-in-out}50%{transform:rotate(90deg) scale(1.15);animation-timing-function:ease-in-out}100%{transform:rotate(180deg) scale(.6)}}[data-state=failed] .pxi-generate-image .t{animation:pxi-generate-image-fa-t .56s}@keyframes pxi-generate-image-fa-t{0%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}45%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0)}}}[data-pxi-paused] .pxi-generate-image *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGenerateImage = forwardRef(function IconGenerateImage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-generate-image", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-generate-image ${className}` : "pxi pxi-generate-image",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "q0", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
            /* @__PURE__ */ jsx("path", { className: "h", pathLength: "1", d: "M3.6 17.75L8.33 13.55A1.6 1.6 0 0 1 10.46 13.55L12.15 15.06A1.6 1.6 0 0 0 14.26 15.08L15.16 14.3A1.6 1.6 0 0 1 17.25 14.29L20.75 17.25" }),
            /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M8.75 5.9Q9.37 7.88 11.35 8.5Q9.37 9.12 8.75 11.1Q8.13 9.12 6.15 8.5Q8.13 7.88 8.75 5.9Z" }) })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "10", style: { "--d": "0.45", "--g": "0.55" }, d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("g", { className: "wa", children: /* @__PURE__ */ jsx("path", { d: "M12 9.4Q12.62 11.38 14.6 12Q12.62 12.62 12 14.6Q11.38 12.62 9.4 12Q11.38 11.38 12 9.4Z" }) }),
          /* @__PURE__ */ jsxs("g", { className: "wo", children: [
            /* @__PURE__ */ jsx("path", { className: "h", pathLength: "1", d: "M3.6 17.75L8.33 13.55A1.6 1.6 0 0 1 10.46 13.55L12.15 15.06A1.6 1.6 0 0 0 14.26 15.08L15.16 14.3A1.6 1.6 0 0 1 17.25 14.29L20.75 17.25" }),
            /* @__PURE__ */ jsx("path", { className: "k", d: "M8.75 5.9Q9.37 7.88 11.35 8.5Q9.37 9.12 8.75 11.1Q8.13 9.12 6.15 8.5Q8.13 7.88 8.75 5.9Z" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { d: "M3.6 17.75L8.33 13.55A1.6 1.6 0 0 1 10.46 13.55L12.15 15.06A1.6 1.6 0 0 0 14.26 15.08L15.16 14.3A1.6 1.6 0 0 1 17.25 14.29L20.75 17.25" }) }),
          /* @__PURE__ */ jsx("g", { className: "fa", children: /* @__PURE__ */ jsx("path", { className: "t", d: "M3.6 17.75L8.33 13.55A1.6 1.6 0 0 1 10.46 13.55L11.4 14.4M14.6 14.75L15.16 14.3A1.6 1.6 0 0 1 17.25 14.29L20.75 17.25" }) }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { className: "qy", pathLength: "1", d: "M6.34 8.37L8.24 10.2A0.4 0.4 0 0 0 8.82 10.16L12.46 5.73" }) }),
          /* @__PURE__ */ jsxs("g", { className: "fa", children: [
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "0" }, d: "M7.1 6.5L10.9 10.3" }),
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "1" }, d: "M10.9 6.5L7.1 10.3" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconGenerateImage
};
