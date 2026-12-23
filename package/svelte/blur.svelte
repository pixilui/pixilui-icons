<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-blur{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-blur *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-blur .c{animation:pxi-blur-c 1.1s}@keyframes pxi-blur-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1.2);opacity:.25}42%{transform:scale(1.2);opacity:.25;animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.85);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-blur .d{animation:pxi-blur-d 1s calc(var(--i)*60ms)}@keyframes pxi-blur-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.3);opacity:.3}42%{transform:scale(.3);opacity:.3;animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.2);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:scale(1)}}}";
  const shapes = "<path class=\"c\" d=\"M8.25 12a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z\"/><path class=\"d\" style=\"--i:0\" d=\"M19.6 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM19.9 12L19.91 12\"/><path class=\"d\" style=\"--i:1\" d=\"M17.29 17.59a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.59 17.59L17.6 17.59\"/><path class=\"d\" style=\"--i:0\" d=\"M11.7 19.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 19.9L12.01 19.9\"/><path class=\"d\" style=\"--i:1\" d=\"M6.11 17.59a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.41 17.59L6.42 17.59\"/><path class=\"d\" style=\"--i:0\" d=\"M3.8 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.1 12L4.11 12\"/><path class=\"d\" style=\"--i:1\" d=\"M6.11 6.41a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.41 6.41L6.42 6.41\"/><path class=\"d\" style=\"--i:0\" d=\"M11.7 4.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 4.1L12.01 4.1\"/><path class=\"d\" style=\"--i:1\" d=\"M17.29 6.41a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.59 6.41L17.6 6.41\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="blur" {css} {shapes} {...props} />
