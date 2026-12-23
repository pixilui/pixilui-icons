<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-backspace{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-backspace *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-backspace .t{animation:pxi-backspace-t .9s}@keyframes pxi-backspace-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateX(-3px) scale(1.04,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(-2.4px) scale(1.03,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.3px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-backspace .k{animation:pxi-backspace-k .9s}@keyframes pxi-backspace-k{0%,12%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:scale(1.2);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:scale(.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.2)}88%{transform:none}}}.pxi-backspace .k{transform-box:view-box;transform-origin:14.1px 12px}";
  const shapes = "<g class=\"t\"><path d=\"M2.63 13.06A1.6 1.6 0 0 1 2.63 10.94L7.44 5.49A2.2 2.2 0 0 1 9.09 4.75L18.25 4.75A3.5 3.5 0 0 1 21.75 8.25L21.75 15.75A3.5 3.5 0 0 1 18.25 19.25L9.09 19.25A2.2 2.2 0 0 1 7.44 18.51Z\"/><path class=\"k\" d=\"M11.7 9.6L16.5 14.4M16.5 9.6L11.7 14.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="backspace" {css} {shapes} {...props} />
