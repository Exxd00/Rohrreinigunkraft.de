"use client";

import ErrorRecovery from "@/components/ui/error-recovery";

export default function GlobalError() {
  return (
    <html lang="de">
      <head>
        <title>Seite vorübergehend nicht erreichbar | Rohrreinigung Kraft Nürnberg</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ margin: 0, background: "hsl(var(--background, 210 40% 98%))" }}>
        <main>
          <ErrorRecovery retry={() => window.location.reload()} />
        </main>
      </body>
    </html>
  );
}
