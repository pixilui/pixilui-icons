<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-effort-medium{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-effort-medium *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-medium .k{animation:pxi-effort-medium-k 1s}@keyframes pxi-effort-medium-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.9)}36%{transform:scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.04)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-medium .h{animation:pxi-effort-medium-h 1s}@keyframes pxi-effort-medium-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-120deg)}32%{transform:rotate(-120deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-medium .t{animation:pxi-effort-medium-t .56s calc(var(--i)*110ms)}@keyframes pxi-effort-medium-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.3);opacity:.2}46%{transform:scale(.3);opacity:.2;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.9);opacity:1}100%{transform:scale(1)}}}.pxi-effort-medium .h{transform-box:view-box;transform-origin:12px 13px}";
  const shapes = "<path class=\"k\" d=\"M5.5 13a6.5 6.5 0 1 1 13 0a6.5 6.5 0 1 1 -13 0Z\"/><path class=\"h\" d=\"M12 8.9L12 11.4\"/><path class=\"t\" style=\"--i:0\" d=\"M2.99 18.2L3.69 17.8\"/><path class=\"t\" style=\"--i:1\" d=\"M2.99 7.8L3.69 8.2\"/><path class=\"t\" style=\"--i:2\" d=\"M12 2.6L12 3.4\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="effort-medium" {css} {shapes} {...props} />
