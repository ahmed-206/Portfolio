// تعريف هيكل البيانات
export interface Project {
  slug: string;
  title: string;
  description: string;
  content: string;
  tech: {
    frontend?: string[];
    backend?: string[];
    testing?: string[];
    database?: string[];
    tools?: string[];
    [key: string]: string[] | undefined; // تسمح بإضافة أقسام أخرى مستقبلاً
  };
  image: string;
  imageAlt: string;
  live: string;
  github: string;
}

export const projects: Project[] = [
  {
    slug: "clinic-management-system",
    title: "Doctori - Clinic Management System",
    description:
      "A full-featured clinic management system that connects Admins, Doctors, and Patients in one unified platform to streamline appointment booking and medical schedule management.",
    content: `
This system is designed to simplify clinic operations.

### Features:
- Admins get full visibility over the clinic: staff, patients, revenue, and real-time statistics.
- Doctors control their own schedule, manage appointments, and issue digital prescriptions without leaving the dashboard.
- Patients can book appointments instantly based on live doctor availability, with zero risk of double-booking.
    `,
    tech: {
      Frontend: ["React.js", "TypeScript", "Tailwind"],
      Backend: ["Supabase Auth", "Edge Functions"],
      Database: ["PostgreSQL"],
      Testing: ["Vitest, React Testing Library"],
    },
    image: "/doctorii.jpg",
    imageAlt: "doctoriCover",
    live: "https://clinic-management-system-umber.vercel.app",
    github: "https://github.com/ahmed-206/Clinic-management-system/tree/main",
  },
  {
    slug: "traveture",
    title: "Traveture - Tour Booking Platform",
    description:
      "A full-stack tour discovery and booking platform where users browse tours, book available seats in real time, and pay securely with Stripe — all backed by a role-based admin system.",
    content: `
Traveture is a complete travel booking system built to handle real-world booking logic, not just a static catalog.

### Features:
- Users browse, filter, and search tours with interactive maps, images, and reviews.
- Real-time seat availability per start date prevents double-booking, even under concurrent requests.
- Secure checkout and payment confirmation powered by Stripe, with signed webhook verification.
- Cookie-based JWT authentication with access/refresh tokens, password recovery, and profile management.
- Users can save favourite tours, manage their bookings, and cancel eligible ones.
- Role-based access control separates regular users, lead-guides, and admins across the entire API.
    `,
    tech: {
      Frontend: ["React.js", "TypeScript", "Tailwind", "TanStack Query"],
      Backend: ["Node.js", "Express", "JWT Auth", "Stripe"],
      Database: ["MongoDB", "Mongoose"],
      Testing: ["Vitest, Supertest"],
    },
    image: "/traveture.jpg",
    imageAlt: "travetureCover",
    live: "https://traveture.vercel.app",
    github: "https://github.com/ahmed-206/traveture",
  },
];
