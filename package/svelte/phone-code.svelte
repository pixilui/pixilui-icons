<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-phone-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-phone-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-code .f{animation:pxi-phone-code-f .95s}@keyframes pxi-phone-code-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(.08,1.03)}26%{transform:scale(.08,1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.06,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-code .l{animation:pxi-phone-code-l .95s}@keyframes pxi-phone-code-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(3px) scale(.2);opacity:0}34%{transform:translateX(-3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateX(.8px) scale(1.12)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-code .r{animation:pxi-phone-code-r .95s}@keyframes pxi-phone-code-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(.2);opacity:0}34%{transform:translateX(3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateX(-.8px) scale(1.12)}82%{transform:none}}}.pxi-phone-code .f{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"f\"><path d=\"M5 6A4 4 0 0 1 9 2L15 2A4 4 0 0 1 19 6L19 18A4 4 0 0 1 15 22L9 22A4 4 0 0 1 5 18Z\"/><path d=\"M10.75 18.75H13.25\"/></g><path class=\"l\" d=\"M10.6 7.65L8.77 9.94A0.5 0.5 0 0 0 8.77 10.56L10.6 12.85\"/><path class=\"r\" d=\"M13.4 7.65L15.23 9.94A0.5 0.5 0 0 1 15.23 10.56L13.4 12.85\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="phone-code" {css} {shapes} {...props} />
