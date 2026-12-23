<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-expand-horizontal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-expand-horizontal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand-horizontal .a{animation:pxi-expand-horizontal-a .85s}@keyframes pxi-expand-horizontal-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand-horizontal .b{animation:pxi-expand-horizontal-b .85s}@keyframes pxi-expand-horizontal-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand-horizontal .l{animation:pxi-expand-horizontal-l .85s}@keyframes pxi-expand-horizontal-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1,0.6)}32%{transform:scale(1,0.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M12 4.5L12 19.5\"/><path class=\"a\" d=\"M9.25 12L3.25 12M6.75 8L3.46 11.29A1 1 0 0 0 3.46 12.71L6.75 16\"/><path class=\"b\" d=\"M14.75 12L20.75 12M17.25 8L20.54 11.29A1 1 0 0 1 20.54 12.71L17.25 16\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="expand-horizontal" {css} {shapes} {...props} />
