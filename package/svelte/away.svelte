<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-away{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-away *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-away .s{animation:pxi-away-rise .6s cubic-bezier(.23,1,.32,1) calc(var(--i)*90ms) both}@keyframes pxi-away-rise{0%{stroke-dashoffset:-1;opacity:0;transform:translateY(2px)}10%{opacity:1}}}.pxi-away .s{stroke-dasharray:1}";
  const shapes = "<path d=\"M18 10.75H18.75A3 3 0 0 1 18.75 16.75H17.4\"/><path d=\"M3.75 9H16.75A1.25 1.25 0 0 1 18 10.25V14.75A6.25 6.25 0 0 1 11.75 21H8.75A6.25 6.25 0 0 1 2.5 14.75V10.25A1.25 1.25 0 0 1 3.75 9Z\"/><path class=\"s\" pathLength=\"1\" style=\"--i:0\" d=\"M6.75 2.5C7.6 3.5 5.9 4.5 6.75 5.75\"/><path class=\"s\" pathLength=\"1\" style=\"--i:1\" d=\"M10.25 2.5C11.1 3.5 9.4 4.5 10.25 5.75\"/><path class=\"s\" pathLength=\"1\" style=\"--i:2\" d=\"M13.75 2.5C14.6 3.5 12.9 4.5 13.75 5.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="away" {css} {shapes} {...props} />
