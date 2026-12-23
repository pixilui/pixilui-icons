<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-support{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-support *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-support .h{animation:pxi-support-h .9s}@keyframes pxi-support-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-support .m{animation:pxi-support-m .9s}@keyframes pxi-support-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-32deg)}38%{transform:rotate(-32deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(7deg)}82%{transform:rotate(-2deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-support .d{animation:pxi-support-d .9s}@keyframes pxi-support-d{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(2.2)}84%{transform:none}}}.pxi-support .h{transform-box:view-box;transform-origin:12px 12px}.pxi-support .m{transform-box:view-box;transform-origin:19px 17px}";
  const shapes = "<g class=\"h\"><path d=\"M4 13V11.25A8 8 0 0 1 20 11.25V13\"/><path d=\"M2.75 14A2 2 0 0 1 4.75 12L5.25 12A2 2 0 0 1 7.25 14L7.25 16.75A2 2 0 0 1 5.25 18.75L4.75 18.75A2 2 0 0 1 2.75 16.75ZM16.75 14A2 2 0 0 1 18.75 12L19.25 12A2 2 0 0 1 21.25 14L21.25 16.75A2 2 0 0 1 19.25 18.75L18.75 18.75A2 2 0 0 1 16.75 16.75Z\"/><g class=\"m\"><path d=\"M19 18.75A3.25 3.25 0 0 1 15.75 21.75H12.75\"/><path class=\"d\" d=\"M11.7 21.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 21.75L12.01 21.75\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="support" {css} {shapes} {...props} />
