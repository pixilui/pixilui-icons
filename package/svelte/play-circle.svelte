<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-play-circle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-play-circle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-play-circle .t{animation:pxi-play-circle-t .85s}@keyframes pxi-play-circle-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-2.4px) scale(.85,1.05);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(7px) scale(1.2,.7);opacity:0}35%,38%{transform:translateX(-7px) scale(1.2,.7);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}66%{transform:translateX(1.6px) scale(1.08)}84%{transform:translateX(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-play-circle .r{animation:pxi-play-circle-r .85s}@keyframes pxi-play-circle-r{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(1px) scale(1.06,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.3px)}80%{transform:none}}}";
  const shapes = "<path class=\"r\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"t\" d=\"M9.16 10.48A1.63 1.63 0 0 1 11.59 9.05L14.33 10.57A1.63 1.63 0 0 1 14.33 13.43L11.59 14.95A1.63 1.63 0 0 1 9.16 13.52Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="play-circle" {css} {shapes} {...props} />
