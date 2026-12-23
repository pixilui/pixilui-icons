<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-file-user{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-user *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-user .p{animation:pxi-file-user-p .95s}@keyframes pxi-file-user-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.07,.82)}26%{transform:scale(1.07,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(.97,1.06)}64%{transform:scale(1.01,.99)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-user .h{animation:pxi-file-user-h .95s}@keyframes pxi-file-user-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(8px) scale(.3);opacity:0}28%{transform:translateY(8px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}52%{transform:translateY(-2.2px) scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(.5px) scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-user .b{animation:pxi-file-user-b .95s}@keyframes pxi-file-user-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.4,0)}28%{transform:scale(.4,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.12,1.3)}72%{transform:scale(.98)}88%{transform:none}}}.pxi-file-user .p{transform-box:view-box;transform-origin:12px 21.5px}.pxi-file-user .b{transform-box:view-box;transform-origin:12px 18.5px}";
  const shapes = "<g class=\"p\"><path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path class=\"f\" d=\"M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/></g><path class=\"b\" d=\"M7.9 18.5C7.9 16.6 9.7 15.4 12 15.4C14.3 15.4 16.1 16.6 16.1 18.5\"/><path class=\"h\" d=\"M10.2 12.4a1.8 1.8 0 1 1 3.6 0a1.8 1.8 0 1 1 -3.6 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="file-user" {css} {shapes} {...props} />
