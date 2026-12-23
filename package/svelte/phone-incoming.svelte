<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-phone-incoming{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-phone-incoming *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-incoming .a{animation:pxi-phone-incoming-a .85s}@keyframes pxi-phone-incoming-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(.8px,-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translate(-1.5px,1.5px);opacity:0}27%{transform:translate(5px,-5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}46%{transform:translate(-1px,1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(.3px,-.3px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-incoming .h{animation:pxi-phone-incoming-h .85s}@keyframes pxi-phone-incoming-h{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translate(-1px,1px) rotate(-9deg);animation-timing-function:ease-in-out}58%{transform:rotate(8deg);animation-timing-function:ease-in-out}66%{transform:rotate(-6deg);animation-timing-function:ease-in-out}74%{transform:rotate(4deg);animation-timing-function:ease-in-out}84%{transform:rotate(-1deg)}}}.pxi-phone-incoming .h{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"h\" d=\"M5.25 3.25H7.4A1.75 1.75 0 0 1 9.06 4.45L10 7.3A1.75 1.75 0 0 1 9.55 9.1L8.1 10.5A13 13 0 0 0 13.5 15.9L14.9 14.45A1.75 1.75 0 0 1 16.7 14L19.55 14.94A1.75 1.75 0 0 1 20.75 16.6V18.75A2 2 0 0 1 18.75 20.75A15.5 15.5 0 0 1 3.25 5.25A2 2 0 0 1 5.25 3.25Z\"/><g class=\"a\"><path d=\"M21 3L15.5 8.5M15.25 4L15.25 7.75A1 1 0 0 0 16.25 8.75L20 8.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="phone-incoming" {css} {shapes} {...props} />
