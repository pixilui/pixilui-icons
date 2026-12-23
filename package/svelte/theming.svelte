<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-theming{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-theming *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-theming .p{animation:pxi-theming-rock .65s}@keyframes pxi-theming-rock{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-14deg)}65%{transform:rotate(6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-theming .d{animation:pxi-theming-d .4s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms + 100ms) both}@keyframes pxi-theming-d{from{transform:scale(0)}}}.pxi-theming .p{transform-origin:40% 90%}";
  const shapes = "<g class=\"p\"><path d=\"M12 2.75A9.25 9.25 0 1 0 12 21.25C13.4 21.25 14.2 20.2 13.9 18.9L13.6 17.6A2.2 2.2 0 0 1 15.75 14.9H17.9C20 14.9 21.25 13.6 21.25 11.75C21.25 6.8 17.1 2.75 12 2.75Z\"/><path class=\"d\" style=\"--i:0\" d=\"M7.1 8.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z\"/><path class=\"d\" style=\"--i:1\" d=\"M13.35 8a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z\"/><path class=\"d\" style=\"--i:2\" d=\"M7.2 13.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.5 13.75L7.51 13.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="theming" {css} {shapes} {...props} />
