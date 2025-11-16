// app/home/page.tsx
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { BottomNav } from "@/components/layout/BottomNav";
import { TopicCard } from "@/components/TopicCard";

const topics = [
  {
    slug: "technology",
    name: "Technology",
    tag: "Tech",
    color: "#F04E3E",
    imageUrl: "/images/topics/technology.png",
    description:
      "Explore the world of technology and see if you’ve got what it takes to go from novice to tech master.",
  },
  {
    slug: "sociology",
    name: "Sociology",
    tag: "Social",
    color: "#2F9B72",
    imageUrl: "/images/topics/sociology.png",
    description:
      "Understand people, groups, and societies through quick daily questions.",
  },
  {
    slug: "history",
    name: "History",
    tag: "History",
    color: "#F3B23C",
    imageUrl: "/images/topics/history.png",
    description:
      "Travel through time and test your memory of key events and figures.",
  },
  {
    slug: "international-politics",
    name: "International Politics",
    tag: "Politics",
    color: "#4C6EF5",
    imageUrl: "/images/topics/politics.png",
    description:
      "From global conflicts to alliances, see how well you know the world stage.",
  },
];

export default function HomePage() {
  const popular = topics[0]; // Technology for now

  return (
    <div>
      {/* Popular Game section */}
      <section className="mb-6">
        <h2 className="mb-2 momo-trust-display-regular text-2xl ml-1 font-semibold text-neutral-900">
          Popular Game 🔥
        </h2>

        <TopicCard
          href={`/quiz/${popular.slug}`}
          name={popular.name}
          tag={popular.tag}
          description={popular.description}
          color={popular.color}
          imageUrl={popular.imageUrl}
        ></TopicCard>
      </section>

      {/* Other topics – smaller list below, if you want */}
      <section>
        <h3 className="mb-2 momo-trust-display-regular text-2xl ml-1 font-semibold text-neutral-900">
          All topics
        </h3>

        <div className="alltop flex gap-3 overflow-x-scroll scroll-smooth scrollbar-hide">
          {topics.map((t) => (
            <TopicCard
              key={t.slug}
              href={`/quiz/${t.slug}`}
              name={t.name}
              tag={t.tag}
              description={t.description}
              color={t.color}
              imageUrl={t.imageUrl}
            />
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
