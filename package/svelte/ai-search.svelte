<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-search .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 60ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-search .l{animation:pxi-ai-search-o .7s ease-in-out}:is([data-working],[aria-busy=true]) .pxi-ai-search .l{animation:pxi-ai-search-o 1.1s ease-in-out infinite}@keyframes pxi-ai-search-o{25%{transform:translate(-1.6px,-1px)}50%{transform:translate(0,-2px)}75%{transform:translate(1.6px,-1px)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}[data-pxi-paused] .pxi-ai-search *{animation-play-state:paused!important}";
  const shapes = "<g class=\"l\"><path d=\"M3.5 10.75a7.25 7.25 0 1 1 14.5 0a7.25 7.25 0 1 1 -14.5 0ZM16.25 16.25L20.75 20.75\"/><g class=\"k\" style=\"--i:0\"><path d=\"M10.75 7.35Q11.57 9.93 14.15 10.75Q11.57 11.57 10.75 14.15Q9.93 11.57 7.35 10.75Q9.93 9.93 10.75 7.35Z\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-search" {css} {shapes} {...props} />
