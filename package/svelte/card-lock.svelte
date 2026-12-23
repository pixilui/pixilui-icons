<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-card-lock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-card-lock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card-lock .l{animation:pxi-card-lock-l .95s}@keyframes pxi-card-lock-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-3.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(.9px) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card-lock .s{animation:pxi-card-lock-s .95s}@keyframes pxi-card-lock-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-2px) rotate(-14deg)}38%{transform:translateY(-2px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card-lock .c{animation:pxi-card-lock-c .95s}@keyframes pxi-card-lock-c{0%,32%{transform:none;animation-timing-function:ease-in-out}40%{transform:translateX(-2px);animation-timing-function:ease-in-out}48%{transform:translateX(2px);animation-timing-function:ease-in-out}56%{transform:translateX(-1.2px);animation-timing-function:ease-in-out}64%{transform:translateX(.6px);animation-timing-function:ease-in-out}74%{transform:none}}}.pxi-card-lock .s{transform-box:view-box;transform-origin:19.65px 15.75px}";
  const shapes = "<path class=\"c\" d=\"M10.5 19.75H7A4.75 4.75 0 0 1 2.25 15V9A4.75 4.75 0 0 1 7 4.25H17A4.75 4.75 0 0 1 21.75 9V11M2.25 9.5H21.75\"/><g class=\"l\"><path d=\"M13.9 18.05A1.8 1.8 0 0 1 15.7 16.25L19.6 16.25A1.8 1.8 0 0 1 21.4 18.05L21.4 19.7A1.8 1.8 0 0 1 19.6 21.5L15.7 21.5A1.8 1.8 0 0 1 13.9 19.7Z\"/><path class=\"s\" d=\"M15.65 16.25V15A2 2 0 0 1 19.65 15V16.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="card-lock" {css} {shapes} {...props} />
