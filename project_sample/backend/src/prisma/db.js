import "dotenv/config"
import pgRuntime from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static"
import rawContract from "./contract.json" with { type: "json"};

export const db = pgRuntime({
  contract: contractFromJson(rawContract),
  url: process.env.DATABASE_URL
})
