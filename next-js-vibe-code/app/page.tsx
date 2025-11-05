import Image from "next/image";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
export default function Home() {

  return (
    <div>
      <Button>Click Me</Button>
    </div>
  );
}
