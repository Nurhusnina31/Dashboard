import "dotenv/config";
import bcrypt from "bcrypt";

import prisma from "../src/config/prisma";

async function main() {
  console.log("Seeding database...");

  // =========================================
  // SEED ROLES
  // =========================================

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
      description: "Standard user access to view air quality monitoring data",
    },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: {
        roleId: role.roleId,
      },
      update: {},
      create: role,
    });
  }

  console.log("Default roles created");

  // =========================================
  // SEED DEVICES
  // =========================================

  console.log("Creating devices...");

  const deviceData = {
    oizomDeviceId: "BD01P0005",
    deviceType: "POLLUDRONE",
    name: "Air Quality Monitoring Station 1",

    location: "Site 1",

    latitude: 3.1296,

    longitude: 101.6787,

    status: "active",
  };

  const device = await prisma.device.upsert({
    where: {
      deviceCode: "AQMS-001",
    },

    update: deviceData,

    create: {
      deviceCode: "AQMS-001",

      ...deviceData,
    },
  });

  console.log(`Device created: ${device.name}`);

  console.log(`Device Code: ${device.deviceCode}`);

  console.log(`Location: ${device.location}`);

  console.log(`Status: ${device.status}`);

  // =========================================
  // SEED DEVICE READING
  // =========================================

  console.log("Creating device reading...");

  const existingReading = await prisma.reading.findFirst({
    where: {
      deviceId: device.id,
    },
  });

  if (!existingReading) {
    await prisma.reading.create({
      data: {
        deviceId: device.id,

        recordedAt: new Date(),

        temperature: 29.4,
        humidity: 71,
        pressure: 1012.3,

        windSpeed: 2.4,
        windDirection: 180,

        aqi: 135,
        aqiKey: "unhealthy",
        aqiMessage: "Dummy development data",

        rawValues: {
          temp: 29.4,
          hum: 71,
          pr: 1012.3,
          ws: 2.4,
          wd: 180,
        },
      },
    });

    console.log("Dummy device reading created");
  } else {
    console.log("Device reading already exists, skipping dummy reading");
  }

  // =========================================
  // SEED SUPER ADMIN
  // =========================================

  const hashedPassword = await bcrypt.hash("Test@12345", 10);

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
  });

  /**
   * Create normal test user
   */

  const userPassword = await bcrypt.hash("Test@12345", 10);

  const normalUser = await prisma.user.upsert({
    where: {
      email: "user@airquality.local",
    },

    update: {},

    create: {
      email: "user@airquality.local",

      passwordHash: userPassword,

      fullName: "Test User",

      isActive: true,
    },
  });

  await prisma.userRole.upsert({
    where: {
      userId: normalUser.id,
    },

    update: {
      roleId: "user",
    },

    create: {
      userId: normalUser.id,

      roleId: "user",
    },
  });

  console.log("Normal test user created");

  console.log("Email: user@airquality.local");

  console.log("Password: Test@12345");

  // =========================================
  // ASSIGN ADMIN ROLE
  // =========================================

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
  });

  console.log("Super admin account created");

  console.log("Email: admin@airquality.local");

  console.log("Password: Test@12345");

  console.log("Seeding complete");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
