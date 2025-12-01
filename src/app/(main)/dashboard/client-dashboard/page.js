import { redirect } from "next/navigation";
import { SectionCards } from "./_components/section-cards";

export default function ClientDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <SectionCards />
    </div>
  );
}

// import { redirect } from "next/navigation";

// export default function Home() {
//     redirect("/dashboard/default");
//     return <>Coming Soon</>;
// }
