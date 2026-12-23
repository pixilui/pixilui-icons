<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-contrast{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-contrast *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contrast .h{animation:pxi-contrast-h .95s}@keyframes pxi-contrast-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(-1,1)}48%{transform:scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(1.04,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contrast .r{animation:pxi-contrast-r .95s}@keyframes pxi-contrast-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(5deg)}86%{transform:none}}}.pxi-contrast .h{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"r\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><g class=\"h\"><path d=\"M12 6.25V17.75\"/><path d=\"M12 6.25A5.75 5.75 0 0 1 12 17.75M12 9H16.9M12 12H17.75M12 15H16.9\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="contrast" {css} {shapes} {...props} />
