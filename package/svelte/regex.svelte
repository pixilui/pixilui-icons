<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-regex{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-regex *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-regex .d{animation:pxi-regex-d .85s}@keyframes pxi-regex-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(1.2,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translate(2.6px,-3.4px) scale(.95,1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:scale(1.2,.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-regex .s{animation:pxi-regex-s .85s}@keyframes pxi-regex-s{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translate(-.5px,.5px) rotate(-15deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(.5px,-.5px) rotate(250deg)}100%{transform:rotate(240deg)}}}.pxi-regex .d{transform-box:view-box;transform-origin:6.25px 19.15px}.pxi-regex .s{transform-box:view-box;transform-origin:15px 9px}";
  const shapes = "<path class=\"d\" d=\"M4.85 17.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0ZM5.95 17.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.25 17.75L6.26 17.75\"/><g class=\"s\"><path d=\"M15 2.75L15 15.25M20.41 5.87L9.59 12.12M20.41 12.12L9.59 5.88\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="regex" {css} {shapes} {...props} />
