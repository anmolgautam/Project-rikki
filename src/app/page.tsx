import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import prisma from "@/lib/db";
const Page = async () => {
  const users = await prisma.user.findMany();

  return (
    <div className="min-h-screen min-w-screen flex  items-center justify-center">
      {/* <Button variant="outline">Click Here</Button> */}
      {JSON.stringify(users)}
    </div>
  );
};

export default Page;
