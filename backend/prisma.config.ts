import { definePrismaConfig } from "prisma/config";

export default definePrismaConfig({
  schema: "src/prisma/schema",
  skills: {
    agents: ["claude", "cursor", "agents", "devin"],
  },
});