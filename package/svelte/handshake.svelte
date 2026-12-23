<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-handshake{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-handshake *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handshake .a{animation:pxi-handshake-a 1s}@keyframes pxi-handshake-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-3.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(.5px,-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handshake .b{animation:pxi-handshake-b 1s}@keyframes pxi-handshake-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(3.4px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(-.5px,-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}";
  const shapes = "<path class=\"a\" d=\"M12 7.25L10.1 6A4 4 0 0 0 7.7 5.25L2.5 6.5V15L4.75 15.5L9.8 19.6A2.6 2.6 0 0 0 13.1 19.6L18.4 15.2\"/><path class=\"b\" d=\"M12 7.25L8.9 10.2A1.75 1.75 0 0 0 11.3 12.75L13.5 11L18.9 15.3L21.5 15V6.5L16.4 5.25A4 4 0 0 0 13.4 6Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="handshake" {css} {shapes} {...props} />
