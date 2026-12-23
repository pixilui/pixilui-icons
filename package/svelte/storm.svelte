<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-storm{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-storm *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-storm .c{animation:pxi-storm-c .95s}@keyframes pxi-storm-c{0%{animation-timing-function:ease-in-out}7%{transform:translateX(-.7px);animation-timing-function:ease-in-out}14%{transform:translateX(.7px);animation-timing-function:ease-in-out}21%{transform:translateX(-.6px);animation-timing-function:ease-in-out}28%{transform:translateX(.4px);animation-timing-function:ease-in-out}34%{transform:translateX(0)}36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-1px)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-storm .b{animation:pxi-storm-b .95s}@keyframes pxi-storm-b{0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,34%{stroke-dashoffset:1;opacity:0}35%{opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{stroke-dashoffset:0;opacity:1}54%,55%{stroke-dashoffset:0;opacity:1;animation-timing-function:steps(1)}56%,60%{stroke-dashoffset:0;opacity:0;animation-timing-function:steps(1)}61%{opacity:1}}}.pxi-storm [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"c\" d=\"M7.5 15.5H7A4.5 4.5 0 0 1 6.4 6.6A5.75 5.75 0 0 1 17.7 7.4A4.1 4.1 0 0 1 17.25 15.5H16.75\"/><path class=\"b\" pathLength=\"1\" d=\"M12.75 12L10.23 15.98A0.5 0.5 0 0 0 10.66 16.75L13.37 16.75A0.5 0.5 0 0 1 13.8 17.51L11.25 21.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="storm" {css} {shapes} {...props} />
