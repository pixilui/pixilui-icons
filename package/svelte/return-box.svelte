<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-return-box{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-return-box *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-return-box .a{animation:pxi-return-box-a .95s}@keyframes pxi-return-box-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(-4px);opacity:0}35%{transform:translateX(5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateX(-1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-return-box .b{animation:pxi-return-box-b .95s}@keyframes pxi-return-box-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1px) rotate(2deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(-1.6px) rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(.4px) rotate(2deg)}78%{transform:none}}}.pxi-return-box .b{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<path class=\"b\" d=\"M3 7.25A4.25 4.25 0 0 1 7.25 3L16.75 3A4.25 4.25 0 0 1 21 7.25L21 16.75A4.25 4.25 0 0 1 16.75 21L7.25 21A4.25 4.25 0 0 1 3 16.75ZM3 8.25H21\"/><path class=\"a\" d=\"M8.25 13.25H13.9A2.1 2.1 0 0 1 13.9 17.5H12M10.5 11L8.25 13.25L10.5 15.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="return-box" {css} {shapes} {...props} />
