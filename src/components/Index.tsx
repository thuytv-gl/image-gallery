import { Html } from '@elysiajs/html'

export default function() {
  return (
    <>
      <div
        hx-trigger="load, windowResized from:body"
        hx-get="/gallery"
        hx-target="#content"
        hx-swap="innerHTML"
        hx-vals='js:{"screenWidth": window.innerWidth }'
      >
      </div>
      <div id="content"></div>
      {`
        <script>
          (function () {
            let lastSize = 0;
            window.addEventListener('resize', function() {
              if (Math.abs(window.innerWidth - lastSize) >= 370) {
                document.body.dispatchEvent(new CustomEvent('windowResized'));
                lastSize = window.innerWidth;
              }
            });
          })()
        </script>
      `}
    </>)
}
