import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/password";
import { slugify } from "../src/lib/slug";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.DEFAULT_ADMIN_EMAIL ?? "admin@ayesha.local").trim().toLowerCase();
  const adminPassword = process.env.DEFAULT_ADMIN_PASSWORD ?? "Admin123!";

  const passwordHash = await hashPassword(adminPassword);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, role: "ADMIN" },
    create: { email: adminEmail, name: "Admin", passwordHash, role: "ADMIN" },
  });

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      midwifeName: "Ayesha Midwife Care",
      phone: "+92 300 0000000",
      whatsapp: "+92 300 0000000",
      email: "hello@example.com",
      address: "Pakistan",
      workingHours: "Mon–Sat: 10:00 AM – 6:00 PM",
      emergencyNote:
        "If you have an emergency, please go to the nearest hospital or call local emergency services immediately.",
    },
  });

  const services = [
    {
      title: "Prenatal care",
      shortDescription: "Routine check-ins, symptom support, nutrition guidance, and planning.",
      description:
        "Placeholder details:\n\n• Pregnancy stage check-ins\n• Nutrition and lifestyle guidance\n• Understanding scans and reports\n• Red flag symptoms and when to seek urgent care\n\nWe tailor guidance to your comfort, family context, and goals.",
    },
    {
      title: "Pregnancy consultation",
      shortDescription: "Ask questions, clarify symptoms, and get a calm plan.",
      description:
        "Placeholder details:\n\n• Q&A for common pregnancy concerns\n• Planning for antenatal visits\n• Comfort measures\n• Mental wellbeing support\n\nIf you have emergency symptoms, please go to the nearest hospital.",
    },
    {
      title: "Birth preparation",
      shortDescription: "Prepare your mind and body with practical birth education.",
      description:
        "Placeholder details:\n\n• Labour stages explained clearly\n• Breathing and comfort techniques\n• Hospital bag checklist\n• Partner/family support guidance\n\nDesigned for Pakistani families with practical checklists.",
    },
    {
      title: "Labour support",
      shortDescription: "Calm coaching, comfort measures, and supportive guidance.",
      description:
        "Placeholder details:\n\n• Comfort positioning and breathing\n• Calm coaching and reassurance\n• Support for birth preferences\n• Practical communication tips\n\nMedical emergencies should be managed by hospital teams.",
    },
    {
      title: "Postnatal care",
      shortDescription: "Support for recovery, healing, and family routines.",
      description:
        "Placeholder details:\n\n• Recovery guidance (sleep, pain, hygiene)\n• Emotional wellbeing check-ins\n• Feeding support basics\n• Family-friendly routines\n\nWe focus on practical steps for home.",
    },
    {
      title: "Newborn care guidance",
      shortDescription: "Bathing, soothing, sleep rhythms, and safe care basics.",
      description:
        "Placeholder details:\n\n• Safe sleep basics\n• Bathing and skin care\n• Soothing, colic, and comfort\n• Umbilical cord care guidance\n\nAlways seek urgent care for fever, breathing issues, or severe concerns.",
    },
    {
      title: "Breastfeeding support",
      shortDescription: "Latching, positioning, comfort, and feeding confidence.",
      description:
        "Placeholder details:\n\n• Latching comfort\n• Pain and soreness support\n• Feeding frequency expectations\n• Practical positioning tips\n\nWe can coordinate with your doctor when needed.",
    },
    {
      title: "Women’s health consultation",
      shortDescription: "Respectful support for common women’s health concerns.",
      description:
        "Placeholder details:\n\n• Menstrual and hormonal concerns\n• Postpartum wellbeing\n• Basic health guidance\n\nFor urgent symptoms, consult a doctor immediately.",
    },
  ];

  for (const s of services) {
    const slug = slugify(s.title);
    await prisma.service.upsert({
      where: { slug },
      update: {
        title: s.title,
        shortDescription: s.shortDescription,
        description: s.description,
        isActive: true,
      },
      create: {
        slug,
        title: s.title,
        shortDescription: s.shortDescription,
        description: s.description,
        isActive: true,
      },
    });
  }

  const tCount = await prisma.testimonial.count();
  if (tCount === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          name: "Sana A.",
          city: "Lahore",
          quote:
            "Ayesha made me feel calm and informed. Every question was answered with respect and clear guidance.",
          isPublished: true,
        },
        {
          name: "Maryam K.",
          city: "Karachi",
          quote:
            "The postnatal plan was practical and helped me recover while caring for my newborn with confidence.",
          isPublished: true,
        },
      ],
    });
  }

  const pCount = await prisma.blogPost.count();
  if (pCount === 0) {
    await prisma.blogPost.create({
      data: {
        slug: "pregnancy-nutrition-basics",
        title: "Pregnancy nutrition basics (Pakistan-friendly)",
        excerpt:
          "Simple, practical nutrition habits for each trimester — with culturally familiar foods.",
        coverImage:
          "https://images.pexels.com/photos/3735746/pexels-photo-3735746.jpeg?auto=compress&cs=tinysrgb&w=1600",
        content:
          "Placeholder content:\n\nFocus on balanced meals, hydration, and gentle movement. Discuss supplements with your doctor.\n\nIf you have severe symptoms or concerns, seek medical care urgently.",
        isPublished: true,
        publishedAt: new Date(),
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
