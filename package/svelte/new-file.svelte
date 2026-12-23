<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-new-file{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-new-file *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=added],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-new-file .x{animation:pxi-new-file-x .6s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-new-file-x{from{transform:rotate(-180deg) scale(0)}}:is([data-state=added],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-new-file .p{animation:pxi-new-file-p .6s}@keyframes pxi-new-file-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(1.4px) scale(.95)}65%{transform:translateY(-.4px)}}}";
  const shapes = "<g class=\"p\"><path d=\"M14 2.5H15.5A4.25 4.25 0 0 1 19.75 6.75V17.25A4.25 4.25 0 0 1 15.5 21.5H8.5A4.25 4.25 0 0 1 4.25 17.25V13.75\"/></g><g class=\"x\"><path d=\"M3.25 6.5H10.75M7 2.75V10.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="new-file" {css} {shapes} {...props} />
