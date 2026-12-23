<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-scooter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scooter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scooter .b{animation:pxi-scooter-b 1s}@keyframes pxi-scooter-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1.6px) skewX(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(3px) skewX(-10deg)}44%{transform:translateX(3px) skewX(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateX(-1px) skewX(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateX(.2px) skewX(-1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scooter .l{animation:pxi-scooter-l .66s calc(var(--i)*90ms)}@keyframes pxi-scooter-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(.3,1);opacity:0}19%,28%{transform:translateX(5px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}70%{transform:translateX(-1px) scale(1.25,1)}100%{transform:translateX(0) scale(1)}}}.pxi-scooter .b{transform-box:view-box;transform-origin:12px 20.25px}";
  const shapes = "<g class=\"b\"><path d=\"M13.75 4H16.5L18.75 15.4M5.75 17.75H13.25C13.5 15.4 15.5 13.75 18.2 13.75\"/><path d=\"M3 17.75a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z\"/><path d=\"M16.25 17.75a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z\"/></g><path class=\"l\" style=\"--i:0\" d=\"M2.25 9H7\"/><path class=\"l\" style=\"--i:1\" d=\"M4.5 12.5H8.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="scooter" {css} {shapes} {...props} />
