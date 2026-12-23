<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-handoff{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-handoff *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handoff .a{animation:pxi-handoff-swap .7s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-handoff-swap{to{transform:rotate(-1turn)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handoff .u{animation:pxi-handoff-u .6s cubic-bezier(.23,1,.32,1)}@keyframes pxi-handoff-u{35%{transform:scale(.9) translateX(-.6px)}}}";
  const shapes = "<g class=\"u\"><path d=\"M3 20.5C3 16.6 6.4 14 11 14\"/><path d=\"M6.75 6.75a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z\"/></g><g class=\"a\"><path d=\"M14 16L21.25 16M19 13.75L21.25 16M21.25 20.25L14 20.25M16.25 22.5L14 20.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="handoff" {css} {shapes} {...props} />
