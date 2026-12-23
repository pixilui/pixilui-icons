<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cloud-lock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud-lock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-lock .c{animation:pxi-cloud-lock-c .95s}@keyframes pxi-cloud-lock-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-2px) scale(1.05,.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(1px) scale(.97,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-lock .s{animation:pxi-cloud-lock-s .95s}@keyframes pxi-cloud-lock-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-2.4px) rotate(-14deg)}38%{transform:translateY(-2.4px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}}.pxi-cloud-lock .s{transform-box:view-box;transform-origin:19.6px 16.25px}.pxi-cloud-lock .c{transform-box:view-box;transform-origin:11px 14px}";
  const shapes = "<path class=\"c\" d=\"M11 18.25H7A4.75 4.75 0 0 1 6.4 8.8A5.9 5.9 0 0 1 17.9 9.6A4.2 4.2 0 0 1 21 12.2\"/><path d=\"M13.85 18.05A1.8 1.8 0 0 1 15.65 16.25L19.55 16.25A1.8 1.8 0 0 1 21.35 18.05L21.35 19.7A1.8 1.8 0 0 1 19.55 21.5L15.65 21.5A1.8 1.8 0 0 1 13.85 19.7Z\"/><path class=\"s\" d=\"M15.6 16.25V15A2 2 0 0 1 19.6 15V16.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cloud-lock" {css} {shapes} {...props} />
