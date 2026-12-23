<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-fast-forward{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fast-forward *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fast-forward .a{animation:pxi-fast-forward-a .75s}@keyframes pxi-fast-forward-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-0.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(10.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateX(9.6px)}100%{transform:translateX(9.75px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fast-forward .b{animation:pxi-fast-forward-b .75s}@keyframes pxi-fast-forward-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-0.5px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(6px);opacity:0}37%{transform:translateX(-15px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}72%{transform:translateX(-9.2px)}100%{transform:translateX(-9.75px);opacity:1}}}";
  const shapes = "<path class=\"a\" d=\"M2.25 9.08A1.9 1.9 0 0 1 5.22 7.51L10.02 10.76A1.5 1.5 0 0 1 10.02 13.24L5.22 16.49A1.9 1.9 0 0 1 2.25 14.92Z\"/><path class=\"b\" d=\"M12 9.08A1.9 1.9 0 0 1 14.97 7.51L19.77 10.76A1.5 1.5 0 0 1 19.77 13.24L14.97 16.49A1.9 1.9 0 0 1 12 14.92Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="fast-forward" {css} {shapes} {...props} />
