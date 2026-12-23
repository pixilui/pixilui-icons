<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-book{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-book *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-book .c{animation:pxi-book-c .85s}@keyframes pxi-book-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-1.2px) rotate(-9deg)}40%{transform:translateY(-1.2px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.5px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-book .b{animation:pxi-book-b .85s}@keyframes pxi-book-b{0%,52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.4px) scale(1.02,.9)}84%{transform:none}}}.pxi-book .c{transform-box:view-box;transform-origin:4px 17px}.pxi-book .b{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"c\"><path d=\"M4 18.75V6A3.5 3.5 0 0 1 7.5 2.5H20V16.25\"/><path d=\"M9 7.25H15\"/></g><g class=\"b\"><path d=\"M20 16.25H6.6A2.6 2.6 0 0 0 6.6 21.5H20V16.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="book" {css} {shapes} {...props} />
