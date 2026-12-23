<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-floor-lamp{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-floor-lamp *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floor-lamp .c{animation:pxi-floor-lamp-c 1s}@keyframes pxi-floor-lamp-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1,2.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1,1.3)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floor-lamp .s{animation:pxi-floor-lamp-s 1s}@keyframes pxi-floor-lamp-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floor-lamp .r{animation:pxi-floor-lamp-r 1s}@keyframes pxi-floor-lamp-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{transform:translateY(-4px) scale(.3);opacity:0}28%{transform:translateY(-4px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}54%{transform:translateY(1px) scale(1.25)}74%{transform:none}}}.pxi-floor-lamp .c{transform-box:view-box;transform-origin:15.5px 10.5px}.pxi-floor-lamp .s{transform-box:view-box;transform-origin:12px 10.5px}.pxi-floor-lamp .r{transform-box:view-box;transform-origin:12px 14px}";
  const shapes = "<path class=\"s\" d=\"M8.6 2.75H15.4L19 10.5H5Z\"/><path d=\"M12 10.5V21.25M8 21.25H16\"/><path class=\"c\" d=\"M15.5 10.5V13.75\"/><path class=\"r\" d=\"M4.5 14.25L3.5 16M19.5 14.25L20.5 16\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="floor-lamp" {css} {shapes} {...props} />
