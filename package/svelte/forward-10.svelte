<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-forward-10{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-forward-10 *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-forward-10 .a{animation:pxi-forward-10-a .95s}@keyframes pxi-forward-10-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(384deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(355deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-forward-10 .n{animation:pxi-forward-10-n .64s calc(var(--i)*70ms)}@keyframes pxi-forward-10-n{0%,10%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(2px) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateX(-.4px)}100%{transform:translateX(0) scale(1)}}}.pxi-forward-10 .a{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"a\"><path d=\"M17.8 4.95A9.25 9.25 0 1 0 20.8 9.2\"/><path d=\"M17.25 1.4L17.86 4.42A0.7 0.7 0 0 1 17.32 5.24L14.25 5.9\"/></g><path class=\"n\" style=\"--i:1\" d=\"M8 10.6L9.5 9.4V15.1\"/><path class=\"n\" style=\"--i:0\" d=\"M12 11A1.55 1.55 0 0 1 15.1 11V13.5A1.55 1.55 0 0 1 12 13.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="forward-10" {css} {shapes} {...props} />
