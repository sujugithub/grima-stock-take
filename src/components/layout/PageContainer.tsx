interface PageContainerProps {
  children: React.ReactNode;
}

export function PageContainer({ children }: PageContainerProps) {
  return (
    <main className="pb-20 px-4 pt-4 space-y-3">
      {children}
    </main>
  );
}
