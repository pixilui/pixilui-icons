<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-git-stash{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-stash *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-stash .c{animation:pxi-git-stash-c .95s}@keyframes pxi-git-stash-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(8px) scale(.6);opacity:0}39%,50%{transform:translateY(-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}78%{transform:translateY(.8px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-stash .t{animation:pxi-git-stash-t .95s}@keyframes pxi-git-stash-t{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(2px) scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.7px)}82%{transform:none}}}.pxi-git-stash .t{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<path class=\"t\" d=\"M3 13.5V16.75A4 4 0 0 0 7 20.75H17A4 4 0 0 0 21 16.75V13.5M3 13.5H7.6L9.4 16.25H14.6L16.4 13.5H21\"/><g class=\"c\"><path d=\"M9.25 6.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path d=\"M5.75 6.25H9.25M14.75 6.25H18.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="git-stash" {css} {shapes} {...props} />
