<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-text-color{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-color *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-color .a{animation:pxi-text-color-a .8s}@keyframes pxi-text-color-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.7px) scale(1.04,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-1.4px) scale(.98,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-color .b{animation:pxi-text-color-b .8s}@keyframes pxi-text-color-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(.2,1)}30%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.04,1)}80%{transform:scale(.99,1)}}}.pxi-text-color .a{transform-box:view-box;transform-origin:12px 15px}.pxi-text-color .b{transform-box:view-box;transform-origin:3.75px 19.9px}";
  const shapes = "<g class=\"a\"><path d=\"M6.25 15L11.28 4.29A0.8 0.8 0 0 1 12.72 4.29L17.75 15M8.4 10.75H15.6\"/></g><path class=\"b\" d=\"M3.75 19.85A1.6 1.6 0 0 1 5.35 18.25L18.65 18.25A1.6 1.6 0 0 1 20.25 19.85L20.25 19.9A1.6 1.6 0 0 1 18.65 21.5L5.35 21.5A1.6 1.6 0 0 1 3.75 19.9Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="text-color" {css} {shapes} {...props} />
