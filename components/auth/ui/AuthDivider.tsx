export default function AuthDivider() {
  return (
    <div className="flex items-center gap-3 py-1 text-sm text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      <span>or</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
