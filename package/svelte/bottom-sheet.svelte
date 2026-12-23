<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bottom-sheet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bottom-sheet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bottom-sheet .s{animation:pxi-bottom-sheet-s .95s}@keyframes pxi-bottom-sheet-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(8.6px);opacity:0}30%{transform:translateY(8.6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}58%{transform:translateY(-5.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(.5px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bottom-sheet .h{animation:pxi-bottom-sheet-h .95s}@keyframes pxi-bottom-sheet-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(5.4px);opacity:0}30%{transform:translateY(5.4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}60%{transform:translateY(-5.4px) scale(1.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateY(.5px)}97%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bottom-sheet .p{animation:pxi-bottom-sheet-p .95s}@keyframes pxi-bottom-sheet-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.4px) scale(.98)}30%{transform:translateY(1.4px) scale(.98);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1px) scale(1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}";
  const shapes = "<path class=\"p\" d=\"M4.5 6.25A4.25 4.25 0 0 1 8.75 2L15.25 2A4.25 4.25 0 0 1 19.5 6.25L19.5 17.75A4.25 4.25 0 0 1 15.25 22L8.75 22A4.25 4.25 0 0 1 4.5 17.75Z\"/><path class=\"s\" d=\"M4.5 14.25A3 3 0 0 1 7.5 11.25H16.5A3 3 0 0 1 19.5 14.25\"/><path class=\"h\" d=\"M10.25 14.75H13.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bottom-sheet" {css} {shapes} {...props} />
