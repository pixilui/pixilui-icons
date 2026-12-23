<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-git-branch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-branch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-branch .b{animation:pxi-git-branch-b .85s}@keyframes pxi-git-branch-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(2.5px) scale(0)}50%{transform:translateY(2.5px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-.9px) scale(1.18)}86%{transform:translateY(.2px) scale(.97)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-branch .l{animation:pxi-git-branch-l .85s}@keyframes pxi-git-branch-l{0%,10%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{stroke-dashoffset:1;opacity:1}25%{stroke-dashoffset:1;opacity:0}26%{opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-branch .a{animation:pxi-git-branch-a .85s}@keyframes pxi-git-branch-a{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.14)}64%{transform:none}}}.pxi-git-branch [pathLength]{stroke-dasharray:1}";
  const shapes = "<path d=\"M6.5 8L6.5 16\"/><path d=\"M3.75 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path class=\"a\" d=\"M3.75 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path class=\"l\" pathLength=\"1\" d=\"M6.5 16A3.5 3.5 0 0 1 10 12.5H14A3.5 3.5 0 0 0 17.5 9V8\"/><path class=\"b\" d=\"M14.75 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="git-branch" {css} {shapes} {...props} />
