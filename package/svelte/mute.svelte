<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-mute{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mute *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=muted],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-mute .x{animation:pxi-draw .32s cubic-bezier(.55,0,1,.45) both}:is([data-state=muted],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-mute .m{animation:pxi-mute-shake .45s ease-in-out .25s}@keyframes pxi-mute-shake{20%{transform:translateX(-1.6px) rotate(-3deg)}40%{transform:translateX(1.4px) rotate(2deg)}60%{transform:translateX(-.9px)}80%{transform:translateX(.4px)}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-mute .x{stroke-dasharray:1}";
  const shapes = "<g class=\"m\"><path d=\"M8.6 4.9A3.75 3.75 0 0 1 15.75 6.25V10.9M8.25 8.4V11.25A3.75 3.75 0 0 0 14.6 14M4.75 11.5A7.25 7.25 0 0 0 17 16.7M19.25 11.5C19.25 12.5 19.05 13.4 18.7 14.25M12 18.75V21.75\"/></g><path class=\"x\" pathLength=\"1\" d=\"M3 3L21 21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="mute" {css} {shapes} {...props} />
