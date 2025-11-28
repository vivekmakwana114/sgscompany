import { useParams } from "next/navigation";

export default function IndustryDetailPage() {
  const { slug } = useParams();

  return <div>Industry detail: {slug}</div>;
}
