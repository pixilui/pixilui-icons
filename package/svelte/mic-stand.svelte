<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-mic-stand{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mic-stand *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mic-stand .m{animation:pxi-mic-stand-m 1.1s}@keyframes pxi-mic-stand-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-14deg)}60%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(3deg)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mic-stand .p{animation:pxi-mic-stand-p 1.1s}@keyframes pxi-mic-stand-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-4deg)}60%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(1deg)}95%{transform:none}}}.pxi-mic-stand .m{transform-box:view-box;transform-origin:12px 10.5px}.pxi-mic-stand .p{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<path class=\"p\" d=\"M8 21.5H16M12 21.5V10.5\"/><g class=\"m\"><path d=\"M4.5 13.6L15.4 8.9\"/><path d=\"M14.95 7.72A2.4 2.4 0 0 1 16.22 4.58L18.25 3.72A2.4 2.4 0 0 1 21.39 4.99L21.39 4.99A2.4 2.4 0 0 1 20.12 8.13L18.1 8.99A2.4 2.4 0 0 1 14.95 7.72Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="mic-stand" {css} {shapes} {...props} />
