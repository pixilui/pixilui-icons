<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-control-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-control-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-control-key .c{animation:pxi-control-key-c .9s}@keyframes pxi-control-key-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(4px) scale(1.15,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-3.4px) scale(.94,1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(3px) scale(1.1,.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-.8px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-control-key .l{animation:pxi-control-key-l .9s}@keyframes pxi-control-key-l{0%,12%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(1.2px) scale(1.15,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:none}52%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(1px) scale(1.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}}.pxi-control-key .c{transform-box:view-box;transform-origin:12px 13.5px}";
  const shapes = "<path class=\"c\" d=\"M5.5 13.5L11.15 7.85A1.2 1.2 0 0 1 12.85 7.85L18.5 13.5\"/><path class=\"l\" d=\"M8 18.25H16\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="control-key" {css} {shapes} {...props} />
