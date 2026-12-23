<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-server-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-server-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-check .d{animation:pxi-server-check-d .64s calc(var(--i)*120ms)}@keyframes pxi-server-check-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(9.6px) scale(1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(-.5px) scale(1.2)}100%{transform:translateX(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-check .t{animation:pxi-server-check-t .95s}@keyframes pxi-server-check-t{0%,58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-1.2px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-check .b{animation:pxi-server-check-b .95s}@keyframes pxi-server-check-b{0%,58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(1px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-check .k{animation:pxi-server-check-k .95s}@keyframes pxi-server-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,48%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}49%{opacity:1}76%{stroke-dashoffset:0;opacity:1}}}.pxi-server-check [pathLength]{stroke-dasharray:1}";
  const shapes = "<g class=\"t\"><path d=\"M3.25 5.75A2.75 2.75 0 0 1 6 3L18 3A2.75 2.75 0 0 1 20.75 5.75L20.75 7.75A2.75 2.75 0 0 1 18 10.5L6 10.5A2.75 2.75 0 0 1 3.25 7.75Z\"/><path class=\"d\" style=\"--i:0\" d=\"M6.7 6.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 6.75L7.01 6.75\"/></g><g class=\"b\"><path d=\"M11 21H6.25A3 3 0 0 1 3.25 18V16.5A3 3 0 0 1 6.25 13.5H12\"/><path class=\"d\" style=\"--i:1\" d=\"M6.7 17.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 17.25L7.01 17.25\"/></g><path class=\"k\" pathLength=\"1\" d=\"M14.18 17.79L16.34 19.87A0.4 0.4 0 0 0 16.92 19.83L21.02 14.85\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="server-check" {css} {shapes} {...props} />
