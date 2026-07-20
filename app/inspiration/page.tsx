import { Container } from "@/components/Container";
import Link from "next/link";

type InspirationItem = {
  name: string;
  description: string;
  link: string;
  logo: string;
};

const inspirations: InspirationItem[] = [
  {
    name: "Harkirat Singh",
    description:"Backend systems and engineering thinking in depth .",
    link: "https://x.com/kirat_tw",
    logo: "https://res.cloudinary.com/durdjjub3/image/upload/v1783779979/hero-img_tjxvj1.webp",
  },
  {
    name: "Manu Arora",
    description:
      "Design engineering with exceptional craftsmanship ",
    link: "https://x.com/mannupaaji",
    logo: "https://res.cloudinary.com/durdjjub3/image/upload/v1783779978/manu_xjomez.webp",
  },
  {
    name: "Love Babbar",
    description: "The reason of mastering DSA fundamentals.",
    link: "https://www.youtube.com/@LoveBabbar",
    logo: "https://media.licdn.com/dms/image/v2/D5603AQEO10ue8NTlBw/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1714135658517?e=1785974400&v=beta&t=CQGzgLgfuWpDRBnNdKfQqBWrU20Ils1PoWe4VeXstj0",
  },
  {
    name: "Striver - Raj Vikramaditya",
    description: "Thinking through algorithms , Patterns simplify complexity.",
    link: "https://takeuforward.org/",
    logo: "https://static.takeuforward.org/content/tuf_logo_F-nFV4asTo",
  },
];

export default function inspirationPage() {
  return (
    <Container>
      <p className="text-foreground pt-4 text-base">
          My personal corner of internet obsessions—people who inspire me, tools that save me, websites I binge, and other rabbit holes worth falling into. Updated whenever I discover something cool.
        </p>
       
        <div className="mt-8 flex flex-col gap-4">
          {inspirations.map((item, index) => (
            <Link
              key={item.link}
              href={item.link}
              target="_blank"
              className="group flex items-center gap-2"
            >
              <div className="mr-2 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-linear-to-b from-neutral-50 to-neutral-100 shadow-sm ring-1 shadow-black/10 ring-black/10 md:size-8">
                <img
                  src={item.logo}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col items-start gap-2 md:flex-row md:items-center">
                <p className="text-foreground font-medium">{item.name}</p>
                <div className="hidden size-1 rounded-full bg-neutral-200 md:block"></div>
                <p className="text-foreground/70 group-hover:text-primary text-balance transition-transform duration-300 group-hover:translate-x-1">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

    </Container>
  );
}
// 