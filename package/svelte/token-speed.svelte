<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-token-speed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-token-speed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-speed .t{animation:pxi-token-speed-t .95s}@keyframes pxi-token-speed-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(10px);opacity:0}33%{transform:translateX(-14px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:skewX(-8deg);opacity:1}64%{transform:translateX(1.2px) skewX(0deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-speed .l{animation:pxi-token-speed-l .62s calc(var(--i)*60ms)}@keyframes pxi-token-speed-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateX(6px) scale(.3,1);opacity:0}44%{transform:translateX(9px) scale(1.6,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}78%{transform:translateX(-.6px) scale(1.15,1)}100%{transform:translateX(0) scale(1)}}}";
  const shapes = "<g class=\"t\"><path d=\"M8.25 12a6.75 6.75 0 1 1 13.5 0a6.75 6.75 0 1 1 -13.5 0Z\"/><path d=\"M12.5 9.6H17.5M15 9.6V14.6\"/></g><path class=\"l\" style=\"--i:0\" d=\"M2 7.75H6.25\"/><path class=\"l\" style=\"--i:1\" d=\"M2 12H4.75\"/><path class=\"l\" style=\"--i:2\" d=\"M2 16.25H6.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="token-speed" {css} {shapes} {...props} />
