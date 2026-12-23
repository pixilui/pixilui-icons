<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-voice-clone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-voice-clone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-clone .f{animation:pxi-voice-clone-f .95s}@keyframes pxi-voice-clone-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translate(-4px,-4px)}34%{transform:translate(-4px,-4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(1px,1px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-clone .k{animation:pxi-voice-clone-k .95s}@keyframes pxi-voice-clone-k{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translate(1.6px,1.6px)}34%{transform:translate(1.6px,1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-.6px,-.6px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-clone .w{animation:pxi-voice-clone-w .56s calc(var(--i)*80ms)}@keyframes pxi-voice-clone-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(1,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}}";
  const shapes = "<path class=\"k\" d=\"M15.5 4.6A3.5 3.5 0 0 0 12.2 2.5H6.5A4 4 0 0 0 2.5 6.5V12.2A3.5 3.5 0 0 0 4.6 15.5\"/><g class=\"f\"><path d=\"M8 12A4 4 0 0 1 12 8L17.5 8A4 4 0 0 1 21.5 12L21.5 17.5A4 4 0 0 1 17.5 21.5L12 21.5A4 4 0 0 1 8 17.5Z\"/><path class=\"w\" style=\"--i:0\" d=\"M11.75 13.75V15.75\"/><path class=\"w\" style=\"--i:1\" d=\"M14.75 11.75V17.75\"/><path class=\"w\" style=\"--i:2\" d=\"M17.75 13.75V15.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="voice-clone" {css} {shapes} {...props} />
