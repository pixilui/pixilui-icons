<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-paste{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-paste *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paste .s{animation:pxi-paste-s .8s}@keyframes pxi-paste-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-3.6px,-2.2px) rotate(-5deg) scale(.94)}38%{transform:translate(-3.6px,-2.2px) rotate(-5deg) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translate(.8px,.7px) rotate(1deg)}82%{transform:translate(-.2px,-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paste .k{animation:pxi-paste-k .8s}@keyframes pxi-paste-k{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-1.3px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paste .b{animation:pxi-paste-b .8s}@keyframes pxi-paste-b{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(-.5px)}72%{transform:none}}}";
  const shapes = "<path class=\"b\" d=\"M8 4H7.25A4 4 0 0 0 3.25 8V17A4 4 0 0 0 7.25 21H8M16 4H16.75A4 4 0 0 1 20.75 8\"/><path class=\"k\" d=\"M8 3.95A1.7 1.7 0 0 1 9.7 2.25L14.3 2.25A1.7 1.7 0 0 1 16 3.95L16 4.3A1.7 1.7 0 0 1 14.3 6L9.7 6A1.7 1.7 0 0 1 8 4.3Z\"/><path class=\"s\" d=\"M11 14.25A3 3 0 0 1 14 11.25L18.25 11.25A3 3 0 0 1 21.25 14.25L21.25 18.75A3 3 0 0 1 18.25 21.75L14 21.75A3 3 0 0 1 11 18.75Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="paste" {css} {shapes} {...props} />
