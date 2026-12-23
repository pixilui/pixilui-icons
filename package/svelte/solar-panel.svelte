<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-solar-panel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-solar-panel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-solar-panel .s{animation:pxi-solar-panel-s 1s}@keyframes pxi-solar-panel-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(4px) scale(.6,0)}28%{transform:translateY(4px) scale(.6,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-.6px) scale(1.2)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-solar-panel .r{animation:pxi-solar-panel-r .62s calc(var(--i)*80ms)}@keyframes pxi-solar-panel-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(3px) scale(.2);opacity:0}52%{transform:translateY(3px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}80%{transform:translateY(-.4px) scale(1.3)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-solar-panel .p{animation:pxi-solar-panel-p 1s}@keyframes pxi-solar-panel-p{0%,24%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(1.05,.62);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(.98,1.08)}84%{transform:none}}}.pxi-solar-panel .p{transform-box:view-box;transform-origin:12px 18px}.pxi-solar-panel .s{transform-box:view-box;transform-origin:12px 6.75px}";
  const shapes = "<g class=\"p\"><path d=\"M6.4 10.5H17.6A1.5 1.5 0 0 1 19.05 11.6L20.75 18H3.25L4.95 11.6A1.5 1.5 0 0 1 6.4 10.5ZM12 10.5V18M4.1 14.25H19.9\"/></g><path d=\"M12 18V21.5M8.5 21.5H15.5\"/><path class=\"s\" d=\"M9.5 6.75A2.5 2.5 0 0 1 14.5 6.75\"/><path class=\"r\" style=\"--i:0\" d=\"M12 1.75V2.25\"/><path class=\"r\" style=\"--i:1\" d=\"M7.4 3.4L7.8 3.9M16.6 3.4L16.2 3.9\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="solar-panel" {css} {shapes} {...props} />
