<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-git-blame{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-blame *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-blame .b{animation:pxi-git-blame-b 1.15s}@keyframes pxi-git-blame-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-7.75px)}28%{transform:translateY(-7.75px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(7.75px)}54%{transform:translateY(7.75px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(-.4px) scale(1.06)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-blame .w{animation:pxi-git-blame-w 1.15s}@keyframes pxi-git-blame-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-.6px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(.6px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateX(1px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-blame .t{animation:pxi-git-blame-t 1.15s}@keyframes pxi-git-blame-t{0%,66%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.4,1)}92%{transform:none}}}.pxi-git-blame .w{transform-box:view-box;transform-origin:6.5px 18.25px}";
  const shapes = "<g class=\"w\"><path d=\"M3.75 8.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path d=\"M2 18.25C2.2 15.5 3.9 14.25 6.5 14.25C9.1 14.25 10.8 15.5 11 18.25\"/></g><path class=\"l\" d=\"M14.5 4.25H21M14.5 19.75H18.5\"/><path class=\"t\" d=\"M16.75 12H19.25\"/><path class=\"b\" d=\"M13.75 11.3A2.3 2.3 0 0 1 16.05 9L19.7 9A2.3 2.3 0 0 1 22 11.3L22 12.7A2.3 2.3 0 0 1 19.7 15L16.05 15A2.3 2.3 0 0 1 13.75 12.7Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="git-blame" {css} {shapes} {...props} />
