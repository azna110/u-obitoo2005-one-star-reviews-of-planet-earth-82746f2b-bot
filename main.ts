import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Planet Earth: a tenant's complaint to an absentee landlord.
const review =
  "One star. Stunning views, but gravity drops everything I own, the heating breaks each winter, and the landlord hasn't fixed anything since the dinosaurs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(review);
