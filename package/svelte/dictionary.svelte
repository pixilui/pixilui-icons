<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-dictionary{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dictionary *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dictionary .b{animation:pxi-dictionary-b .95s}@keyframes pxi-dictionary-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.8px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-2.4px) rotate(7deg) scale(.98,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.5px) rotate(-1deg) scale(1.04,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dictionary .a{animation:pxi-dictionary-a .95s}@keyframes pxi-dictionary-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1.1,.06)}40%{transform:scale(1.1,.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.96,1.2)}82%{transform:none}}}.pxi-dictionary .b{transform-box:view-box;transform-origin:12px 21.75px}.pxi-dictionary .a{transform-box:view-box;transform-origin:12.25px 13.5px}";
  const shapes = "<g class=\"b\"><path d=\"M20 17.25H6.9A2.4 2.4 0 0 0 6.9 21.75H20V5.25A3 3 0 0 0 17 2.25H7.5A3 3 0 0 0 4.5 5.25V19.5\"/><path class=\"a\" d=\"M9.25 13.5L12.25 6L15.25 13.5M10.3 11.25H14.2\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="dictionary" {css} {shapes} {...props} />
