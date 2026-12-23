<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-leaderboard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-leaderboard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-leaderboard .p{animation:pxi-leaderboard-up .4s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms) both}@keyframes pxi-leaderboard-up{from{transform:scaleY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-leaderboard .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 330ms) both}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}.pxi-leaderboard .p{transform-origin:50% 100%}";
  const shapes = "<path d=\"M2.5 21.5L21.5 21.5\"/><path class=\"p\" style=\"--i:0\" d=\"M15 17.25H18.25A1.75 1.75 0 0 1 20 19V21.5\"/><path class=\"p\" style=\"--i:1\" d=\"M9 15.5H5.75A1.75 1.75 0 0 0 4 17.25V21.5\"/><path class=\"p\" style=\"--i:2\" d=\"M9 21.5V14.25A1.75 1.75 0 0 1 10.75 12.5H13.25A1.75 1.75 0 0 1 15 14.25V21.5\"/><g class=\"k\" style=\"--i:0\"><path d=\"M11.55 2.41A0.5 0.5 0 0 1 12.45 2.41L13.26 4.05A0.4 0.4 0 0 0 13.56 4.27L15.37 4.53A0.5 0.5 0 0 1 15.65 5.39L14.34 6.66A0.4 0.4 0 0 0 14.22 7.02L14.53 8.82A0.5 0.5 0 0 1 13.81 9.35L12.19 8.5A0.4 0.4 0 0 0 11.81 8.5L10.19 9.35A0.5 0.5 0 0 1 9.47 8.82L9.78 7.02A0.4 0.4 0 0 0 9.66 6.66L8.35 5.39A0.5 0.5 0 0 1 8.63 4.53L10.44 4.27A0.4 0.4 0 0 0 10.74 4.05Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="leaderboard" {css} {shapes} {...props} />
