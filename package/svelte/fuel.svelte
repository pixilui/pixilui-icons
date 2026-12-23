<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-fuel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fuel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fuel .h{animation:pxi-fuel-h .95s}@keyframes pxi-fuel-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(1px,-2.4px) rotate(8deg)}26%{transform:translate(1px,-2.4px) rotate(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(.8px) rotate(-2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fuel .b{animation:pxi-fuel-b .95s}@keyframes pxi-fuel-b{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.98,1.03)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fuel .l{animation:pxi-fuel-l .64s calc(var(--i)*110ms)}@keyframes pxi-fuel-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(0,1)}44%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.3,1)}100%{transform:scale(1)}}}.pxi-fuel .h{transform-box:view-box;transform-origin:14px 14px}.pxi-fuel .l{transform-box:view-box;transform-origin:7px 16px}.pxi-fuel .b{transform-box:view-box;transform-origin:9px 21px}";
  const shapes = "<g class=\"b\"><path d=\"M4 21V6.25A3.5 3.5 0 0 1 7.5 2.75H10.5A3.5 3.5 0 0 1 14 6.25V21\"/><path d=\"M7 7H11V10H7Z\"/></g><path d=\"M2.25 21H15.75\"/><path class=\"h\" d=\"M14 12.5H15.5A1.75 1.75 0 0 1 17.25 14.25V16.5A1.9 1.9 0 0 0 21.05 16.5V9.25L18 5.75\"/><path class=\"l\" style=\"--i:1\" d=\"M7 14.5H11\"/><path class=\"l\" style=\"--i:0\" d=\"M7 17.5H11\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="fuel" {css} {shapes} {...props} />
