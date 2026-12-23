<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cherry{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cherry *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry .a{animation:pxi-cherry-a 1.15s}@keyframes pxi-cherry-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:rotate(-4deg)}46%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:rotate(-2deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry .b{animation:pxi-cherry-b 1.15s}@keyframes pxi-cherry-b{0%,28%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:rotate(-32deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:rotate(3deg)}74%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(-7deg)}100%{transform:none}}}.pxi-cherry .a{transform-box:view-box;transform-origin:13px 3.25px}.pxi-cherry .b{transform-box:view-box;transform-origin:13px 3.25px}";
  const shapes = "<path class=\"t\" d=\"M9 3.25H17.25\"/><g class=\"a\"><path d=\"M13 3.25C11 6.2 8.75 9 7.5 12.75\"/><path d=\"M2.85 16.5a3.9 3.9 0 1 1 7.8 0a3.9 3.9 0 1 1 -7.8 0Z\"/></g><g class=\"b\"><path d=\"M13 3.25C14.4 6.5 16 9.4 17 13.5\"/><path d=\"M13.55 17.25a3.7 3.7 0 1 1 7.4 0a3.7 3.7 0 1 1 -7.4 0Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cherry" {css} {shapes} {...props} />
