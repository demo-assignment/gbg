import { LATEST_HARDCORE_EVENTS } from "@/app/common/constants";
import EventDetail from "@/app/components/EventDetail";

// Return a list of `params` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  return LATEST_HARDCORE_EVENTS.map(item => ({
    id: item.id,
    name: item.name,
  }));
}

// Multiple versions of this page will be statically generated
// using the `params` returned by `generateStaticParams`
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const itemDetail = LATEST_HARDCORE_EVENTS.find(item => item.id === id) || {};
  const name = itemDetail?.name as string;
  return <EventDetail id={id} name={name || ""} />;
}
