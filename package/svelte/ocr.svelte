<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ocr{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ocr *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ocr .t{animation:pxi-ocr-t 1.05s}@keyframes pxi-ocr-t{0%,10%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{stroke-dashoffset:-1;opacity:1}22.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ocr .f{animation:pxi-ocr-f 1.05s}@keyframes pxi-ocr-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(.86)}64%{transform:scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1.03)}96%{transform:none}}}.pxi-ocr [pathLength]{stroke-dasharray:1}.pxi-ocr .f{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"f\" d=\"M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8\"/><path class=\"f\" d=\"M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8\"/><path class=\"f\" d=\"M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16\"/><path class=\"f\" d=\"M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16\"/><path class=\"t\" pathLength=\"1\" d=\"M8 9.25V7.5H16V9.25M12 7.5V16.5M10.25 16.5H13.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ocr" {css} {shapes} {...props} />
