<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-open-sign{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-open-sign *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-open-sign .s{animation:pxi-open-sign-s 1.15s}@keyframes pxi-open-sign-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-open-sign .f{animation:pxi-open-sign-f 1.15s}@keyframes pxi-open-sign-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(1,.08);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1,1.05)}44%{transform:none}}}.pxi-open-sign .s{transform-box:view-box;transform-origin:12px 3px}.pxi-open-sign .f{transform-box:view-box;transform-origin:12px 14.5px}";
  const shapes = "<g class=\"s\"><path d=\"M5.25 9L11.3 3.4A1 1 0 0 1 12.7 3.4L18.75 9\"/><g class=\"f\"><path d=\"M2.25 12.25A3.25 3.25 0 0 1 5.5 9L18.5 9A3.25 3.25 0 0 1 21.75 12.25L21.75 16.75A3.25 3.25 0 0 1 18.5 20L5.5 20A3.25 3.25 0 0 1 2.25 16.75Z\"/><path d=\"M7 14.5H17\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="open-sign" {css} {shapes} {...props} />
