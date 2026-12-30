import RelatedReviews from "@/components/RelatedReviews";

export default function ReviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <RelatedReviews />
    </>
  );
}
