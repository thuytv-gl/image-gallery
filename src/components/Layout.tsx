import { Html } from '@elysiajs/html'

export default function(Body: any) {
  return function(props: any) {
    return (
      <html lang="en">
        <head>
          <title>Gallery</title>
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <link rel="stylesheet" href="/static/style.css?v=2" />
          <script src="/static/lazyImage.js?v=1"></script>
          <script src="/static/htmx.min.js"></script>
          <script src="/static/_hyperscript.min.js"></script>
        </head>
        <body>
          <Body {...props} />
        </body>
      </html>
    )
  }
}
