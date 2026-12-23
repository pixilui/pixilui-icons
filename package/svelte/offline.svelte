<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-offline{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-offline *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=offline],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-offline .a{animation:pxi-offline-a .7s calc(var(--i)*120ms) both}@keyframes pxi-offline-a{30%,60%{opacity:.1}45%{opacity:.7}}:is([data-state=offline],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-offline .x{animation:pxi-offline-x .5s cubic-bezier(.34,1.56,.64,1) .3s both}@keyframes pxi-offline-x{from{transform:rotate(-90deg) scale(0)}}}";
  const shapes = "<path class=\"a\" style=\"--i:0\" d=\"M2.25 8.75A14.5 14.5 0 0 1 21.75 8.75\"/><path class=\"a\" style=\"--i:1\" d=\"M5.75 13A9.25 9.25 0 0 1 18.25 13\"/><g class=\"x\"><path d=\"M9.75 15.75L14.25 20.25M14.25 15.75L9.75 20.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="offline" {css} {shapes} {...props} />
