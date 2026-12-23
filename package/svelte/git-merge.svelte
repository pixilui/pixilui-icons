<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-git-merge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-merge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-merge .a{animation:pxi-git-merge-a .8s}@keyframes pxi-git-merge-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.68);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}38%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-merge .l{animation:pxi-git-merge-l .8s}@keyframes pxi-git-merge-l{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}17%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{opacity:1}42%{stroke-dashoffset:0}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-merge .b{animation:pxi-git-merge-b .8s}@keyframes pxi-git-merge-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%,38%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(1.9px) scale(1.12)}80%{transform:translateX(-.4px) scale(.98)}}}.pxi-git-merge [pathLength]{stroke-dasharray:1}";
  const shapes = "<path d=\"M6.25 8.25V15.75\"/><path class=\"l\" pathLength=\"1\" d=\"M6.25 8.25C6.25 12.1 9.4 14.75 14.6 14.75\"/><path class=\"a\" d=\"M3.5 5.5a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path d=\"M3.5 18.5a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path class=\"b\" d=\"M14.7 14.75a2.9 2.9 0 1 1 5.8 0a2.9 2.9 0 1 1 -5.8 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="git-merge" {css} {shapes} {...props} />
