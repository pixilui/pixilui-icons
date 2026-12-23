<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sources{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sources *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sources .r{animation:pxi-sources-turn .7s}@keyframes pxi-sources-turn{0%{animation-timing-function:ease-in}40%{transform:scaleX(0) skewY(-6deg)}41%{transform:scaleX(0)}to{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sources .l{animation:pxi-sources-l .7s}@keyframes pxi-sources-l{40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:translateY(-.8px) scaleX(1.04)}}}.pxi-sources .r{transform-origin:0 50%}.pxi-sources .l{transform-origin:100% 50%}";
  const shapes = "<path class=\"l\" d=\"M12 6A4.5 4.5 0 0 0 8 3.75H4.5A2 2 0 0 0 2.5 5.75V16.5A2 2 0 0 0 4.5 18.5H8.75A3.5 3.5 0 0 1 12 20.75Z\"/><path class=\"r\" d=\"M12 6A4.5 4.5 0 0 1 16 3.75H19.5A2 2 0 0 1 21.5 5.75V16.5A2 2 0 0 1 19.5 18.5H15.25A3.5 3.5 0 0 0 12 20.75Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sources" {css} {shapes} {...props} />
