import "dotenv/config"
import bcrypt from "bcrypt"

import prisma from "../src/config/prisma"

async function main() {
  console.log("Seeding database...")

  const roles = [
    {
      roleId: "admin",
      roleName: "Administrator",
      description:
        "Full system access including user management and system configuration",
    },
    {
      roleId: "user",
      roleName: "User",
      description:
        "Standard user access to view air quality monitoring data",
    },
  ]

  for (const role of roles) {
    await prisma.role.upsert({
      where: {
        roleId: role.roleId,
      },
      update: {},
      create: role,
    })
  }

  console.log("Default roles created")

  const hashedPassword = await bcrypt.hash(
    "Test@12345",
    10
  )

  const superAdmin = await prisma.user.upsert({
    where: {
      email: "admin@airquality.local",
    },
    update: {},
    create: {
      email: "admin@airquality.local",
      passwordHash: hashedPassword,
      fullName: "Super Admin",
      isActive: true,
    },
  })

  await prisma.userRole.upsert({
    where: {
      userId: superAdmin.id,
    },
    update: {
      roleId: "admin",
    },
    create: {
      userId: superAdmin.id,
      roleId: "admin",
    },
  })

  console.log("Super admin account created")
  console.log("Email: admin@airquality.local")
  console.log("Password: Test@1234")
  console.log("Seeding complete")
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })