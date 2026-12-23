<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-radix{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-radix *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-radix .p{animation:pxi-brand-radix-p .62s calc(var(--i)*110ms)}@keyframes pxi-brand-radix-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(.8px) scale(1.1,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(.4px) scale(1.06,.92)}100%{transform:none}}}.pxi-brand-radix path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"p\" style=\"--i:0\" d=\"M11.6 22A6.4 6.4 0 0 1 5.2 15.6A6.4 6.4 0 0 1 11.6 9.2Z\"/><path class=\"p\" style=\"--i:1\" d=\"M11.6 2V8.4H5.2V2Z\"/><path class=\"p\" style=\"--i:2\" d=\"M15.6 8.4A3.2 3.2 0 1 1 15.6 2A3.2 3.2 0 0 1 15.6 8.4\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-radix" {css} {shapes} {...props} />
