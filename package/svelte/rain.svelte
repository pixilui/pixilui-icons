<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-rain{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rain *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rain .c{animation:pxi-rain-c .95s}@keyframes pxi-rain-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1.05,.9)}28%{transform:scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.98,1.03)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rain .d{animation:pxi-rain-d .7s calc(var(--i)*90ms)}@keyframes pxi-rain-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translate(-.9px,2.6px);opacity:0}21%,30%{transform:translate(1.2px,-3.4px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}56%{transform:translate(-.2px,.6px) scale(1,1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}}.pxi-rain .c{transform-box:view-box;transform-origin:12px 15.5px}";
  const shapes = "<path class=\"c\" d=\"M7 15.5A4.5 4.5 0 0 1 6.4 6.6A5.75 5.75 0 0 1 17.7 7.4A4.1 4.1 0 0 1 17.25 15.5Z\"/><path class=\"d\" style=\"--i:0\" d=\"M8.3 18.75L7.4 21.35\"/><path class=\"d\" style=\"--i:1\" d=\"M12.5 18.75L11.6 21.35\"/><path class=\"d\" style=\"--i:2\" d=\"M16.7 18.75L15.8 21.35\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="rain" {css} {shapes} {...props} />
