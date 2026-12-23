<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-american-football{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-american-football *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-american-football .b{animation:pxi-american-football-b 1.05s}@keyframes pxi-american-football-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(-2px,2px) scale(1.02);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(5px,-5px) scale(.7);opacity:0}33%,38%{transform:translate(-6px,6px) scale(.8);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}68%{transform:translate(1px,-1px) scale(1.04)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-american-football .l{animation:pxi-american-football-l 1.05s}@keyframes pxi-american-football-l{0%,36%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translate(-2px,-2px) scale(.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translate(2px,2px) scale(.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-american-football .l{transform-box:view-box;transform-origin:12px 12px}.pxi-american-football .b{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"b\"><path d=\"M3.5 20.5C1.5 12.5 11.5 1.5 20.5 3.5C22.5 11.5 12.5 22.5 3.5 20.5Z\"/><path class=\"l\" d=\"M9 15L15 9M10 11.5L12.5 14M12 9.5L14.5 12\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="american-football" {css} {shapes} {...props} />
