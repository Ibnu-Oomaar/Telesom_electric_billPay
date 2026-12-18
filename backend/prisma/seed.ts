import argon2 from "argon2";
import { prisma } from "../src/lib/prisma";

async function main() {
  const seedPassword = process.env.ADMIN_SEED_PASSWORD;
  if (!seedPassword) {
    throw new Error("ADMIN_SEED_PASSWORD must be set to seed the admin user.");
  }

  const password = await argon2.hash(seedPassword);

  await prisma.users.upsert({
    where: { email: "abdirisak@gmail.com" },
    update: {
      first_name: "Abdirisak",
      last_name: "Moktar",
      email: "abdirisak@gmail.com",
      phone_number: "634788021",
      password,
      state: "Hargeisa",
      profile: "",
      role: "ADMIN",
    },
    create: {
      first_name: "Abdirisak",
      last_name: "Moktar",
      email: "abdirisak@gmail.com",
      phone_number: "634788021",
      password,
      state: "Hargeisa",
      profile: "",
      role: "ADMIN",
      balance: { create: {} },
      setting: { create: {} },
    },
  });

  console.info("Admin user seeded.");
}

main()
  .catch((error: unknown) => {
    console.error("Failed to seed admin user:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
