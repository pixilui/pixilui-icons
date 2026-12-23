<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-wifi-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wifi-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wifi-off .l{animation:pxi-wifi-off-l .95s}@keyframes pxi-wifi-off-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}41%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wifi-off .w{animation:pxi-wifi-off-w .64s calc(var(--i)*70ms)}@keyframes pxi-wifi-off-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.4px) scale(.6);opacity:0}34%{transform:translateY(1.4px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}70%{transform:translateY(-.4px) scale(1.08)}100%{transform:translateY(0) scale(1)}}}.pxi-wifi-off [pathLength]{stroke-dasharray:1}.pxi-wifi-off .w{transform-box:view-box;transform-origin:12px 19px}";
  const shapes = "<path class=\"w\" style=\"--i:0\" d=\"M11.4 19a0.6 0.6 0 1 1 1.2 0a0.6 0.6 0 1 1 -1.2 0ZM11.7 19a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 19L12.01 19\"/><path class=\"w\" style=\"--i:1\" d=\"M8.54 15.54A4.9 4.9 0 0 1 13.99 14.52\"/><path class=\"w\" style=\"--i:2\" d=\"M5.28 12.28A9.5 9.5 0 0 1 7.54 10.61M12.17 9.5A9.5 9.5 0 0 1 18.72 12.28\"/><path class=\"w\" style=\"--i:3\" d=\"M2.03 9.03A14.1 14.1 0 0 1 4.12 7.31M8.35 5.38A14.1 14.1 0 0 1 21.97 9.03\"/><path class=\"l\" pathLength=\"1\" d=\"M3 3L21 21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="wifi-off" {css} {shapes} {...props} />
