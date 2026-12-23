<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-primary-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-primary-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-primary-key .k{animation:pxi-primary-key-k 1.05s}@keyframes pxi-primary-key-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(1.2px) scale(1,-1)}62%{transform:translateX(1.2px) scale(1,-1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-primary-key .f{animation:pxi-primary-key-f 1.05s}@keyframes pxi-primary-key-f{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-primary-key .h{animation:pxi-primary-key-h 1.05s}@keyframes pxi-primary-key-h{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-primary-key .k{transform-box:view-box;transform-origin:8.4px 14.9px}.pxi-primary-key .h{transform-box:view-box;transform-origin:6.25px 5.88px}";
  const shapes = "<path class=\"f\" d=\"M2.25 7.5A4.5 4.5 0 0 1 6.75 3L17.25 3A4.5 4.5 0 0 1 21.75 7.5L21.75 16.5A4.5 4.5 0 0 1 17.25 21L6.75 21A4.5 4.5 0 0 1 2.25 16.5ZM2.25 8.75H21.75\"/><path class=\"h\" d=\"M6.25 5.88H9.5\"/><g class=\"k\"><path d=\"M6 14.9a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z\"/><path d=\"M10.8 14.9H17.75V17.2M14.75 14.9V16.7\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="primary-key" {css} {shapes} {...props} />
