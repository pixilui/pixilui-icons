<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-piano{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-piano *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-piano .k{animation:pxi-piano-k .56s calc(var(--i)*170ms)}@keyframes pxi-piano-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(2.6px) scale(1,.9)}48%{transform:translateY(2.6px) scale(1,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.5px)}100%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-piano .b{animation:pxi-piano-b .9s}@keyframes pxi-piano-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.8px) rotate(-1.5deg)}34%{transform:none}38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(.8px) rotate(1.5deg)}70%{transform:none}}}.pxi-piano .b{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<g class=\"b\"><path d=\"M2.75 8A4 4 0 0 1 6.75 4L17.25 4A4 4 0 0 1 21.25 8L21.25 16A4 4 0 0 1 17.25 20L6.75 20A4 4 0 0 1 2.75 16Z\"/><path d=\"M8.9 14.5V20M15.1 14.5V20\"/></g><path class=\"k\" style=\"--i:0\" d=\"M7.2 4.8A0.8 0.8 0 0 1 8 4L9.8 4A0.8 0.8 0 0 1 10.6 4.8L10.6 12.2A0.8 0.8 0 0 1 9.8 13L8 13A0.8 0.8 0 0 1 7.2 12.2Z\"/><path class=\"k\" style=\"--i:1\" d=\"M13.4 4.8A0.8 0.8 0 0 1 14.2 4L16 4A0.8 0.8 0 0 1 16.8 4.8L16.8 12.2A0.8 0.8 0 0 1 16 13L14.2 13A0.8 0.8 0 0 1 13.4 12.2Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="piano" {css} {shapes} {...props} />
