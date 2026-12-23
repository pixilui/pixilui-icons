<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-database{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-database *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-database .s{animation:pxi-ai-database-s .95s}@keyframes pxi-ai-database-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-6.7px,-13px) rotate(-90deg) scale(.8);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(-6.7px,-9px) rotate(-90deg) scale(.3);opacity:0}41%,48%{transform:translate(-3px,-3px) rotate(-90deg) scale(0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}74%{transform:rotate(6deg) scale(1.25)}90%{transform:scale(.98)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-database .t{animation:pxi-ai-database-t .95s}@keyframes pxi-ai-database-t{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(1.6px) scale(1.05,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.6px) scale(.98,1.1)}76%{transform:translateY(.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-database .m{animation:pxi-ai-database-m .95s}@keyframes pxi-ai-database-m{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.9px)}84%{transform:none}}}";
  const shapes = "<path d=\"M3.75 6V18A7 3 0 0 0 10.75 21M17.75 6V9.5\"/><path class=\"m\" d=\"M3.75 12A7 3 0 0 0 10.75 15\"/><path class=\"t\" d=\"M3.75 6A7 3 0 1 1 17.75 6A7 3 0 1 1 3.75 6Z\"/><path class=\"s\" d=\"M17.5 12.75Q18.52 15.98 21.75 17Q18.52 18.02 17.5 21.25Q16.48 18.02 13.25 17Q16.48 15.98 17.5 12.75Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-database" {css} {shapes} {...props} />
