<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-user-voice{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-voice *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-voice .w{animation:pxi-user-voice-w .64s calc(var(--i)*120ms)}@keyframes pxi-user-voice-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(3px);opacity:0}19%,28%{transform:translateX(-5px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}70%{transform:translateX(1.2px) scale(1.2)}100%{transform:translateX(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-voice .h{animation:pxi-user-voice-h .95s}@keyframes pxi-user-voice-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-voice .b{animation:pxi-user-voice-b .95s}@keyframes pxi-user-voice-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(.97,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1.03,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:none}}}.pxi-user-voice .b{transform-box:view-box;transform-origin:10.75px 20.75px}";
  const shapes = "<path class=\"b\" d=\"M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35\"/><path class=\"h\" d=\"M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z\"/><path class=\"w\" style=\"--i:0\" d=\"M17.75 5A3.5 3.5 0 0 1 17.75 9\"/><path class=\"w\" style=\"--i:1\" d=\"M20.4 2.9A7.25 7.25 0 0 1 20.4 11.1\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="user-voice" {css} {shapes} {...props} />
