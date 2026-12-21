export const PagesHeader = ({ title }: { title: string }) => {
  return (
    <header className="sticky top-0 bg-beige-100 z-10 text-xl font-bold text-black pb-8 pt-8">
      {title}
    </header>
  );
};
