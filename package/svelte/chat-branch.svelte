<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-chat-branch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chat-branch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-branch .a{animation:pxi-chat-branch-a .95s}@keyframes pxi-chat-branch-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1.16)}54%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-branch .l{animation:pxi-chat-branch-l .95s}@keyframes pxi-chat-branch-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-branch .e{animation:pxi-chat-branch-e .95s}@keyframes pxi-chat-branch-e{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}46%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.18)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-branch .b{animation:pxi-chat-branch-b .95s}@keyframes pxi-chat-branch-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:none}}}.pxi-chat-branch [pathLength]{stroke-dasharray:1}.pxi-chat-branch .b{transform-box:view-box;transform-origin:4px 21px}";
  const shapes = "<path class=\"b\" d=\"M12.5 18.25H8.25L4.05 21.4A.85 .85 0 0 1 2.75 20.7V8A5 5 0 0 1 7.75 3H16.25A5 5 0 0 1 21.25 8V11.5\"/><path class=\"a\" d=\"M7.25 10.6a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z\"/><path class=\"l\" pathLength=\"1\" d=\"M10.25 10.6H11.5A5.75 5.75 0 0 1 17.25 16.35\"/><path class=\"e\" d=\"M15.15 18.6a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="chat-branch" {css} {shapes} {...props} />
