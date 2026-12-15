import ClientComponents from "@/components/client-components";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div>
      book/[id] page: {id}
      <ClientComponents>
        <></>
      </ClientComponents>
    </div>
  );
}
