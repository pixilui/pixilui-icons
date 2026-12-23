<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-schedule{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-schedule *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-schedule .c{animation:pxi-ai-schedule-c .9s}@keyframes pxi-ai-schedule-c{0%,64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(.8px) scale(1.02,.97)}90%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-schedule .r{animation:pxi-ai-schedule-r .9s calc(var(--i)*60ms)}@keyframes pxi-ai-schedule-r{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(1px)}88%{transform:translateY(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-schedule .s{animation:pxi-ai-schedule-s .9s}@keyframes pxi-ai-schedule-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(-4px) scale(.55)}26%{transform:translateX(-4px) scale(.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateX(4px) scale(.55)}50%{transform:translateX(4px) scale(.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px) rotate(90deg) scale(1.2)}84%{transform:rotate(90deg) scale(.96)}100%{transform:rotate(90deg)}}}.pxi-ai-schedule .c{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<path class=\"c\" d=\"M3 9.25A5 5 0 0 1 8 4.25L16 4.25A5 5 0 0 1 21 9.25L21 16.5A5 5 0 0 1 16 21.5L8 21.5A5 5 0 0 1 3 16.5ZM3 10H21\"/><path class=\"r\" style=\"--i:0\" d=\"M7.75 2.25V6\"/><path class=\"r\" style=\"--i:1\" d=\"M16.25 2.25V6\"/><path class=\"s\" d=\"M12 12.4Q12.79 14.91 15.3 15.7Q12.79 16.49 12 19Q11.21 16.49 8.7 15.7Q11.21 14.91 12 12.4Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-schedule" {css} {shapes} {...props} />
