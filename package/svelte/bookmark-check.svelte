<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bookmark-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bookmark-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bookmark-check .b{animation:pxi-bookmark-check-b .9s}@keyframes pxi-bookmark-check-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(.6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bookmark-check .k{animation:pxi-bookmark-check-k .9s}@keyframes pxi-bookmark-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}}.pxi-bookmark-check [pathLength]{stroke-dasharray:1}.pxi-bookmark-check .b{transform-box:view-box;transform-origin:12px 2.5px}";
  const shapes = "<g class=\"b\"><path d=\"M4.75 6.75A4.25 4.25 0 0 1 9 2.5L15 2.5A4.25 4.25 0 0 1 19.25 6.75L19.25 19.27A1.3 1.3 0 0 1 17.21 20.34L12.91 17.38A1.6 1.6 0 0 0 11.09 17.38L6.79 20.34A1.3 1.3 0 0 1 4.75 19.27Z\"/><path class=\"k\" pathLength=\"1\" d=\"M8.94 9.92L10.84 11.75A0.4 0.4 0 0 0 11.42 11.71L15.06 7.29\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bookmark-check" {css} {shapes} {...props} />
