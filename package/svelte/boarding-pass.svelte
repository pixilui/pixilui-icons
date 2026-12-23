<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-boarding-pass{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-boarding-pass *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-boarding-pass .p{animation:pxi-boarding-pass-p 1.05s}@keyframes pxi-boarding-pass-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(5.5px,-2px) rotate(-18deg);opacity:0}35%,40%{transform:translate(-6px,1.6px) rotate(-10deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}74%{transform:translate(.9px,-.4px) rotate(3deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-boarding-pass .t{animation:pxi-boarding-pass-t 1.05s}@keyframes pxi-boarding-pass-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-boarding-pass .t{transform-box:view-box;transform-origin:12px 12px}.pxi-boarding-pass .p{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"t\" d=\"M6 4.75H18A3.5 3.5 0 0 1 21.5 8.25V9.25A2.75 2.75 0 0 0 21.5 14.75V15.75A3.5 3.5 0 0 1 18 19.25H6A3.5 3.5 0 0 1 2.5 15.75V14.75A2.75 2.75 0 0 0 2.5 9.25V8.25A3.5 3.5 0 0 1 6 4.75Z\"/><path class=\"p\" d=\"M7.5 12H15.75M12.75 12L10.5 8.25M12.75 12L10.5 15.75M7.5 12L6.75 10.5M7.5 12L6.75 13.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="boarding-pass" {css} {shapes} {...props} />
