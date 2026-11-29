export function PageIntro({ title, text }: { title: string; text: string }) {
  return (
    <div className="pt-14 pb-12 md:pt-24 md:pb-16">
      <h1 className="text-title">{title}</h1>
      <p className="text-lead mt-5 max-w-[36rem] text-muted">{text}</p>
    </div>
  );
}
