<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-agent-question{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-question *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-question .q{animation:pxi-agent-question-q 1s}@keyframes pxi-agent-question-q{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.6px) scale(1.1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-3px) rotate(12deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(.4px) scale(1.1,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1.2px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-question .h{animation:pxi-agent-question-h 1s}@keyframes pxi-agent-question-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-11deg)}44%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-question .e{animation:pxi-agent-question-e 1s}@keyframes pxi-agent-question-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1.3,1.5)}44%{transform:scale(1.3,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1,.7)}86%{transform:none}}}.pxi-agent-question .q{transform-box:view-box;transform-origin:18px 22px}.pxi-agent-question .h{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<g class=\"h\"><path d=\"M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25\"/><path class=\"a\" d=\"M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z\"/><path class=\"e\" d=\"M8.75 12.5V14.25M13.75 12.5V14.25\"/></g><g class=\"q\"><path d=\"M15.6 16.2A2.4 2.4 0 1 1 18.9 18.35C18.25 18.65 18 19 18 19.6\"/><path d=\"M17.7 21.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18 21.75L18.01 21.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="agent-question" {css} {shapes} {...props} />
