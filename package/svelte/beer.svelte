<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-beer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-beer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-beer .m{animation:pxi-beer-m 1.05s}@keyframes pxi-beer-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px) rotate(-24deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(1.4px) rotate(16deg);animation-timing-function:ease-in-out}40%{transform:rotate(6deg);animation-timing-function:ease-in-out}48%{transform:rotate(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-3deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-beer .f{animation:pxi-beer-f 1.05s}@keyframes pxi-beer-f{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-2px) rotate(-5deg) scale(1.08,1.3);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.4px) scale(1.03,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}}.pxi-beer .m{transform-box:view-box;transform-origin:10.5px 21.5px}.pxi-beer .f{transform-box:view-box;transform-origin:10.5px 9px}";
  const shapes = "<g class=\"m\"><path d=\"M4.5 9V18.25A3.25 3.25 0 0 0 7.75 21.5H13.25A3.25 3.25 0 0 0 16.5 18.25V9M16.5 11H18.25A2.5 2.5 0 0 1 20.75 13.5V15.5A2.5 2.5 0 0 1 18.25 18H16.5\"/><path class=\"l\" d=\"M8.5 13V17.5M12.5 13V17.5\"/><path class=\"f\" d=\"M4.5 9A3 3 0 0 1 5 4.1A3.6 3.6 0 0 1 11 3.4A3.2 3.2 0 0 1 16.5 6.2C16.5 7.6 16.2 8.6 15.25 9Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="beer" {css} {shapes} {...props} />
