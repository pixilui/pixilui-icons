<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-kill-switch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-kill-switch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-kill-switch .k{animation:pxi-kill-switch-k .9s}@keyframes pxi-kill-switch-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1.8px) scale(1,1.05)}32%{transform:translateY(-1.8px) scale(1,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(3px) scale(1.05,.8)}52%{transform:translateY(3px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.6px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-kill-switch .b{animation:pxi-kill-switch-b .9s}@keyframes pxi-kill-switch-b{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(.6px) scale(1.04,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}.pxi-kill-switch .b{transform-box:view-box;transform-origin:12px 21.25px}.pxi-kill-switch .k{transform-box:view-box;transform-origin:12px 16px}";
  const shapes = "<path class=\"b\" d=\"M3 21.25H21M4.75 21.25V18.5A2.5 2.5 0 0 1 7.25 16H16.75A2.5 2.5 0 0 1 19.25 18.5V21.25\"/><g class=\"k\"><path d=\"M8.5 16V12.5H15.5V16\"/><path d=\"M4.75 10.25A7.25 5.5 0 0 1 19.25 10.25V11A1.5 1.5 0 0 1 17.75 12.5H6.25A1.5 1.5 0 0 1 4.75 11Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="kill-switch" {css} {shapes} {...props} />
