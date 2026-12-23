<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-align-edge-left{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-edge-left *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-edge-left .a{animation:pxi-align-edge-left-a .85s}@keyframes pxi-align-edge-left-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(4.56px)}32%{transform:translateX(4.56px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(0.2px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-edge-left .b{animation:pxi-align-edge-left-b .85s}@keyframes pxi-align-edge-left-b{0%,4%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(7.2px)}40%{transform:translateX(7.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(0.2px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-edge-left .l{animation:pxi-align-edge-left-l .85s}@keyframes pxi-align-edge-left-l{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(-1.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-0.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(-1.2px)}86%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M3.25 3L3.25 21\"/><path class=\"a\" d=\"M6.75 6.9A1.9 1.9 0 0 1 8.65 5L18.85 5A1.9 1.9 0 0 1 20.75 6.9L20.75 8.35A1.9 1.9 0 0 1 18.85 10.25L8.65 10.25A1.9 1.9 0 0 1 6.75 8.35Z\"/><path class=\"b\" d=\"M6.75 15.65A1.9 1.9 0 0 1 8.65 13.75L13.35 13.75A1.9 1.9 0 0 1 15.25 15.65L15.25 17.1A1.9 1.9 0 0 1 13.35 19L8.65 19A1.9 1.9 0 0 1 6.75 17.1Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="align-edge-left" {css} {shapes} {...props} />
