import type { NextPage } from "next";

import { SectionCards } from "./_components/section-cards";
import { UserCard } from "./_components/user-card";

const ClientDashboardPage: NextPage = () => {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <SectionCards />
      <UserCard name={"vineeth"} age={26} />{" "}
    </div>
  );
};

export default ClientDashboardPage;
