export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mesh-bg flex min-h-screen items-center justify-center p-6">{children}</div>
  );
}
