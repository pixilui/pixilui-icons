<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-issue-closed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-issue-closed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-issue-closed .k{animation:pxi-issue-closed-k 1s}@keyframes pxi-issue-closed-k{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{opacity:1}50%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-issue-closed .t{animation:pxi-issue-closed-t 1s}@keyframes pxi-issue-closed-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0,1)}48%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.1,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-issue-closed .c{animation:pxi-issue-closed-c 1s}@keyframes pxi-issue-closed-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-.8px)}34%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(1px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.3px)}84%{transform:none}}}.pxi-issue-closed [pathLength]{stroke-dasharray:1}.pxi-issue-closed .t{transform-box:view-box;transform-origin:13.25px 12px}";
  const shapes = "<g class=\"c\"><path d=\"M2.25 9.25A4.5 4.5 0 0 1 6.75 4.75L17.25 4.75A4.5 4.5 0 0 1 21.75 9.25L21.75 14.75A4.5 4.5 0 0 1 17.25 19.25L6.75 19.25A4.5 4.5 0 0 1 2.25 14.75Z\"/><path class=\"k\" pathLength=\"1\" d=\"M5.19 12.16L6.91 13.81A0.4 0.4 0 0 0 7.49 13.77L10.81 9.74\"/><path class=\"t\" d=\"M13.25 12H18.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="issue-closed" {css} {shapes} {...props} />
