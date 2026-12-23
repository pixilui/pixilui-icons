<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-party{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-party *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-party .c{animation:pxi-party-c 1s}@keyframes pxi-party-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(.6px,-.6px) scale(.86,1.02)}24%{transform:translate(.6px,-.6px) scale(.86);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(-1px,1px) scale(1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(.4px,-.4px) rotate(-4deg)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-party .p{animation:pxi-party-p .86s calc(var(--i)*60ms)}@keyframes pxi-party-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translate(-7px,7px) scale(.1);opacity:0}28%{transform:translate(-8px,8px) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}58%{transform:translate(1px,-1px) rotate(8deg) scale(1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(.3px) scale(.98)}100%{transform:none}}}.pxi-party .c{transform-box:view-box;transform-origin:3.5px 20.4px}.pxi-party .p{transform-box:view-box;transform-origin:17px 7px}";
  const shapes = "<g class=\"c\"><path d=\"M8.4 8.5L15.5 15.6L4.6 20.4A.9 .9 0 0 1 3.5 19.3Z\"/><path d=\"M6.4 13.25L10.7 17.5\"/></g><path class=\"p\" style=\"--i:0\" d=\"M11.7 3.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 3.5L12.01 3.5M20.45 12.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.75 12.25L20.76 12.25M19.95 3.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.25 3.75L20.26 3.75\"/><path class=\"p\" style=\"--i:1\" d=\"M14.25 9.75C16.25 8.75 15.25 6.4 17.25 5.25M16.75 12.25C18 11.4 18.6 9.9 20.5 8.9\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="party" {css} {shapes} {...props} />
