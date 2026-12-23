<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cherry-pick{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cherry-pick *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry-pick .k{animation:pxi-cherry-pick-k 1.2s}@keyframes pxi-cherry-pick-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(7.8px)}46%{transform:translateY(7.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(-1px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateY(0) rotate(2deg)}98%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry-pick .c{animation:pxi-cherry-pick-c 1.2s}@keyframes pxi-cherry-pick-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.2,1)}34%{transform:scale(1.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.94,1)}80%{transform:scale(.94,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry-pick .n{animation:pxi-cherry-pick-n 1.2s}@keyframes pxi-cherry-pick-n{0%{opacity:1;animation-timing-function:steps(1)}1%{opacity:1}12%{transform:scale(.4);opacity:0}26%{transform:scale(.4);opacity:0;animation-timing-function:steps(1)}34%{transform:scale(1);opacity:1}100%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry-pick .l{animation:pxi-cherry-pick-l 1.2s}@keyframes pxi-cherry-pick-l{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(.8px) scale(1.03,1)}64%{transform:none}}}.pxi-cherry-pick .k{transform-box:view-box;transform-origin:12px 2px}.pxi-cherry-pick .c{transform-box:view-box;transform-origin:12px 4.5px}";
  const shapes = "<g class=\"k\"><path class=\"c\" d=\"M12 2V4.5M7.25 11.5V9.25A4.75 4.75 0 0 1 16.75 9.25V11.5\"/><path class=\"n\" d=\"M9.75 11a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z\"/></g><path class=\"l\" d=\"M2.25 19H7.75M16.25 19H21.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cherry-pick" {css} {shapes} {...props} />
