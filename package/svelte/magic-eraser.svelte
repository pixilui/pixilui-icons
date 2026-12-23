<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-magic-eraser{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-magic-eraser *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magic-eraser .e{animation:pxi-magic-eraser-e 1s}@keyframes pxi-magic-eraser-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(4px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateX(-1.4px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(2.4px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(-.4px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magic-eraser .s{animation:pxi-magic-eraser-s 1s}@keyframes pxi-magic-eraser-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}48%{transform:translate(-5px,5px) rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(.6px,-.6px) rotate(8deg) scale(1.2)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magic-eraser .l{animation:pxi-magic-eraser-l 1s}@keyframes pxi-magic-eraser-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(.55,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:scale(1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:scale(1.03,1)}94%{transform:none}}}.pxi-magic-eraser .e{transform-box:view-box;transform-origin:9px 18.5px}.pxi-magic-eraser .l{transform-box:view-box;transform-origin:18.5px 21.5px}";
  const shapes = "<g class=\"e\"><path d=\"M10.87 6.63A1.6 1.6 0 0 1 13.13 6.63L16.62 10.12A1.6 1.6 0 0 1 16.62 12.38L10.82 18.18A1.1 1.1 0 0 1 10.04 18.5L7.71 18.5A1.1 1.1 0 0 1 6.93 18.18L3.34 14.59A0.3 0.3 0 0 1 3.25 14.38L3.25 14.38A0.3 0.3 0 0 1 3.34 14.16Z\"/><path d=\"M7.75 9.75L13.5 15.5\"/></g><path class=\"l\" d=\"M7.25 21.5H18.5\"/><path class=\"s\" d=\"M18.75 1.85Q19.57 4.43 22.15 5.25Q19.57 6.07 18.75 8.65Q17.93 6.07 15.35 5.25Q17.93 4.43 18.75 1.85Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="magic-eraser" {css} {shapes} {...props} />
