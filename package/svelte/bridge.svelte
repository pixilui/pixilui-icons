<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bridge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bridge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bridge .d{animation:pxi-bridge-d 1.1s}@keyframes pxi-bridge-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.4px) scale(1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateY(1.1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bridge .c{animation:pxi-bridge-c 1.1s}@keyframes pxi-bridge-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1,.78);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-bridge .c{transform-box:view-box;transform-origin:12px 5.5px}";
  const shapes = "<g class=\"d\"><path d=\"M2.25 16.75H21.75M12 10.5V16.75\"/></g><path d=\"M7 4V20.5M17 4V20.5\"/><path class=\"c\" d=\"M2.25 12C4.5 11 6 9 7 5.5C9 11.5 15 11.5 17 5.5C18 9 19.5 11 21.75 12\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bridge" {css} {shapes} {...props} />
