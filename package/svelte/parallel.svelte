<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-parallel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-parallel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-parallel .a{animation:pxi-parallel-a 1s}@keyframes pxi-parallel-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(7px);opacity:0}45%{transform:translateX(-7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}78%{transform:translateX(1.2px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-parallel .b{animation:pxi-parallel-b 1s}@keyframes pxi-parallel-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(7px);opacity:0}33%{transform:translateX(-7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translateX(1.6px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-parallel .c{animation:pxi-parallel-c 1s}@keyframes pxi-parallel-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateX(7px);opacity:0}55%{transform:translateX(-7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{opacity:1}88%{transform:translateX(1px)}99%{transform:none}}}";
  const shapes = "<path class=\"a\" d=\"M3 5L20 5M17.9 2.4L19.86 4.36A0.9 0.9 0 0 1 19.86 5.64L17.9 7.6\"/><path class=\"b\" d=\"M3 12L20 12M17.9 9.4L19.86 11.36A0.9 0.9 0 0 1 19.86 12.64L17.9 14.6\"/><path class=\"c\" d=\"M3 19L20 19M17.9 16.4L19.86 18.36A0.9 0.9 0 0 1 19.86 19.64L17.9 21.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="parallel" {css} {shapes} {...props} />
