<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-chat-history{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chat-history *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-history .m{animation:pxi-chat-history-m 1.05s}@keyframes pxi-chat-history-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-740deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(-714deg)}92%{transform:rotate(-720deg)}100%{transform:rotate(-720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-history .u{animation:pxi-chat-history-u 1.05s}@keyframes pxi-chat-history-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-66deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(5deg)}94%{transform:rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat-history .b{animation:pxi-chat-history-b 1.05s}@keyframes pxi-chat-history-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(3deg)}92%{transform:none}}}.pxi-chat-history .m{transform-box:view-box;transform-origin:12px 10.75px}.pxi-chat-history .u{transform-box:view-box;transform-origin:12px 10.75px}.pxi-chat-history .b{transform-box:view-box;transform-origin:4px 21px}";
  const shapes = "<path class=\"b\" d=\"M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z\"/><path d=\"M7.9 10.6a4.1 4.1 0 1 1 8.2 0a4.1 4.1 0 1 1 -8.2 0Z\"/><path class=\"m\" d=\"M12 8.4V10.75\"/><path class=\"u\" d=\"M12 10.75L13.5 11.8\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="chat-history" {css} {shapes} {...props} />
