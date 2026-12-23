<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-paragraph{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-paragraph *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paragraph .s{animation:pxi-paragraph-s .7s calc(var(--i)*90ms)}@keyframes pxi-paragraph-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(1,.3)}28%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,1.05)}80%{transform:scale(1,.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paragraph .b{animation:pxi-paragraph-b .85s}@keyframes pxi-paragraph-b{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}82%{stroke-dashoffset:0;opacity:1}}}.pxi-paragraph [pathLength]{stroke-dasharray:1}.pxi-paragraph .s{transform-box:view-box;transform-origin:12px 3px}";
  const shapes = "<path class=\"b\" pathLength=\"1\" d=\"M12 12.25H9.5A4.63 4.63 0 0 1 9.5 3H19.5\"/><path class=\"s\" style=\"--i:0\" d=\"M12 3V21\"/><path class=\"s\" style=\"--i:1\" d=\"M16.5 3V21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="paragraph" {css} {shapes} {...props} />
