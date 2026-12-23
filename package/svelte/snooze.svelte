<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-snooze{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-snooze *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snooze .z{animation:pxi-snooze-z .72s calc(var(--i)*110ms)}@keyframes pxi-snooze-z{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(1.6px,-2.4px) rotate(10deg);opacity:0}31%,34%{transform:translate(-2.4px,3px) rotate(-12deg) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}72%{transform:translate(.4px,-.6px) rotate(4deg) scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}";
  const shapes = "<path class=\"z\" style=\"--i:0\" d=\"M3 11.75L9.63 11.75A0.4 0.4 0 0 1 9.93 12.41L3.57 19.84A0.4 0.4 0 0 0 3.87 20.5L10.5 20.5\"/><path class=\"z\" style=\"--i:1\" d=\"M12.25 6.75L16.4 6.75A0.4 0.4 0 0 1 16.7 7.41L12.8 12.09A0.4 0.4 0 0 0 13.1 12.75L17.25 12.75\"/><path class=\"z\" style=\"--i:2\" d=\"M18 3L20.62 3A0.4 0.4 0 0 1 20.92 3.66L18.58 6.34A0.4 0.4 0 0 0 18.88 7L21.5 7\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="snooze" {css} {shapes} {...props} />
