<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-coupon{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-coupon *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-coupon .b{animation:pxi-coupon-b .9s}@keyframes pxi-coupon-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(2.2px) rotate(9deg)}48%{transform:translateX(2.2px) rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateX(-.4px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateX(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-coupon .a{animation:pxi-coupon-a .9s}@keyframes pxi-coupon-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-.8px)}48%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateX(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-coupon .d{animation:pxi-coupon-d .6s calc(var(--i)*60ms)}@keyframes pxi-coupon-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1,.3)}70%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:scale(1)}}}.pxi-coupon .b{transform-box:view-box;transform-origin:14.75px 19px}";
  const shapes = "<path class=\"a\" d=\"M14.75 5H5.75A3.25 3.25 0 0 0 2.5 8.25V9.25A2.75 2.75 0 0 1 2.5 14.75V15.75A3.25 3.25 0 0 0 5.75 19H14.75\"/><g class=\"b\"><path d=\"M14.75 5H18.25A3.25 3.25 0 0 1 21.5 8.25V9.25A2.75 2.75 0 0 0 21.5 14.75V15.75A3.25 3.25 0 0 1 18.25 19H14.75\"/></g><path class=\"d\" style=\"--i:0\" d=\"M14.75 7.9L14.75 9.15\"/><path class=\"d\" style=\"--i:1\" d=\"M14.75 11.4L14.75 12.65\"/><path class=\"d\" style=\"--i:2\" d=\"M14.75 14.9L14.75 16.15\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="coupon" {css} {shapes} {...props} />
