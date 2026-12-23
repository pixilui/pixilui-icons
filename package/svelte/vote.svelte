<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-vote{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vote *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vote .b{animation:pxi-vote-b .9s}@keyframes pxi-vote-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1,1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:scale(1,.04)}42%{transform:scale(1,.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,1.06)}82%{transform:scale(1,.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vote .x{animation:pxi-vote-x .9s}@keyframes pxi-vote-x{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(.7px)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vote .k{animation:pxi-vote-k .9s}@keyframes pxi-vote-k{0%,34%{stroke-dashoffset:0;opacity:1;animation-timing-function:steps(1)}35%,58%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}59%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}}.pxi-vote [pathLength]{stroke-dasharray:1}.pxi-vote .b{transform-box:view-box;transform-origin:12px 16px}";
  const shapes = "<path class=\"x\" d=\"M5.5 12.75H5A2 2 0 0 0 3.1 14.1L2.75 15.25V18.5A2.75 2.75 0 0 0 5.5 21.25H18.5A2.75 2.75 0 0 0 21.25 18.5V15.25L20.9 14.1A2 2 0 0 0 19 12.75H18.5M2.75 16H21.25\"/><g class=\"b\"><path d=\"M6.25 16V5A2.5 2.5 0 0 1 8.75 2.5H15.25A2.5 2.5 0 0 1 17.75 5V16\"/><path class=\"k\" pathLength=\"1\" d=\"M9.12 8.41L10.89 10.11A0.4 0.4 0 0 0 11.47 10.08L14.88 5.93\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="vote" {css} {shapes} {...props} />
