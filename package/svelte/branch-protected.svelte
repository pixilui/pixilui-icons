<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-branch-protected{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-branch-protected *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-protected .s{animation:pxi-branch-protected-s 1.05s}@keyframes pxi-branch-protected-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1px) rotate(8deg)}28%{transform:translateX(1px) rotate(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(-3px) rotate(-6deg) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.5px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-protected .k{animation:pxi-branch-protected-k 1.05s}@keyframes pxi-branch-protected-k{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}70%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-protected .l{animation:pxi-branch-protected-l 1.05s}@keyframes pxi-branch-protected-l{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateX(-1.2px) rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(.3px) rotate(1deg)}84%{transform:none}}}.pxi-branch-protected [pathLength]{stroke-dasharray:1}.pxi-branch-protected .l{transform-box:view-box;transform-origin:6px 21.5px}";
  const shapes = "<path class=\"l\" d=\"M6 7.5L6 16.5M3.5 5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0ZM3.5 19a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z\"/><g class=\"s\"><path d=\"M16.75 6.4L21.25 8.1A1 1 0 0 1 21.9 9V12.1C21.9 15.3 19.8 17.4 17.1 18.6A1.2 1.2 0 0 1 16.2 18.6C13.6 17.4 11.4 15.3 11.4 12.1V9A1 1 0 0 1 12 8.1L16.3 6.4A1 1 0 0 1 16.75 6.4Z\"/><path class=\"k\" pathLength=\"1\" d=\"M14.42 12.52L15.72 13.77A0.4 0.4 0 0 0 16.3 13.74L18.88 10.6\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="branch-protected" {css} {shapes} {...props} />
