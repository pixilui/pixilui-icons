<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-mailbox{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mailbox *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mailbox .f{animation:pxi-mailbox-f .95s}@keyframes pxi-mailbox-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(90deg)}34%{transform:rotate(90deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-4deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mailbox .b{animation:pxi-mailbox-b .95s}@keyframes pxi-mailbox-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(3deg)}38%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-1.5deg)}94%{transform:none}}}.pxi-mailbox .f{transform-box:view-box;transform-origin:16px 12px}.pxi-mailbox .b{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"b\"><path d=\"M6.5 6H16.75A5 5 0 0 1 21.75 11V16.25A1.25 1.25 0 0 1 20.5 17.5H11\"/><path d=\"M11 17.5V10.25A4.25 4.25 0 0 0 2.5 10.25V16.25A1.25 1.25 0 0 0 3.75 17.5H11M5.5 12H8\"/><path d=\"M12 17.5V21.5\"/><path class=\"f\" d=\"M16 12L16 3.55A0.8 0.8 0 0 1 16.8 2.75L19.25 2.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="mailbox" {css} {shapes} {...props} />
