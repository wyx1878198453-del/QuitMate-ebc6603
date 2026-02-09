export function Footer() {
  return (
    <footer className="fixed bottom-0 w-full bg-gradient-to-r from-background/95 to-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t border-primary/10">
      <div className="container flex h-14 items-center justify-between">
        <p className="mx-6 text-sm text-muted-foreground">
          QuitMate - Your AI Smoking Cessation Agent
        </p>
        <p className="mx-6 text-sm text-muted-foreground">
          © 2024 All rights reserved
        </p>
      </div>
    </footer>
  )
}