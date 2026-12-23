<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-antivirus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-antivirus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-antivirus .v{animation:pxi-antivirus-v 1.05s}@keyframes pxi-antivirus-v{0%{animation-timing-function:ease-in-out}10%{transform:translateX(-1px) rotate(-22deg);animation-timing-function:ease-in-out}20%{transform:translateX(1px) rotate(22deg);animation-timing-function:ease-in-out}30%{transform:translateX(-1px) rotate(-22deg);animation-timing-function:ease-in-out}40%{transform:scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:scale(.35)}60%{transform:scale(.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(8deg) scale(1.1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-antivirus .s{animation:pxi-antivirus-s 1.05s}@keyframes pxi-antivirus-s{0%,36%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:scale(.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.05)}92%{transform:none}}}.pxi-antivirus .v{transform-box:view-box;transform-origin:12px 11.5px}.pxi-antivirus .s{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"s\" d=\"M12 2.4C12.35 2.4 12.7 2.47 13 2.6L18.4 4.75A2.25 2.25 0 0 1 19.8 6.85V11.5C19.8 16.3 16.9 19.5 13 21.3A2.3 2.3 0 0 1 11 21.3C7.1 19.5 4.2 16.3 4.2 11.5V6.85A2.25 2.25 0 0 1 5.6 4.75L11 2.6C11.3 2.47 11.65 2.4 12 2.4Z\"/><g class=\"v\"><path d=\"M9.4 11.5a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z\"/><path d=\"M12 8.9L12 7.1\"/><path d=\"M14.25 10.2L15.81 9.3\"/><path d=\"M14.25 12.8L15.81 13.7\"/><path d=\"M12 14.1L12 15.9\"/><path d=\"M9.75 12.8L8.19 13.7\"/><path d=\"M9.75 10.2L8.19 9.3\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="antivirus" {css} {shapes} {...props} />
