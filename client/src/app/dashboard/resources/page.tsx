import { getMyResources } from "@/services/resource.server.service";
import Link from "next/link";

export default async function Page() {
  const resources = await getMyResources();
  console.log(resources, 'resources');

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Career Resources</h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        This section is coming soon.
      </p>

      <Link href='/dashboard/resources/add-resource'>
        Add Resource
      </Link>
      <Link href='/dashboard/resources/add-document'>
        Add Document
      </Link>
    </div>
  );
}
