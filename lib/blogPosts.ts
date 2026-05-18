export const NEON_LOCO_PHOTOS = [
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/neonloco.jpg",
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/neonloco_1.jpg",
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/neonloco_2.jpg",
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/neonloco_3.jpg",
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/neonloco_4.jpg",
] as const;

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image?: string | readonly string[];
  intro: string;
  sections: {
    heading?: string;
    body: string[];
  }[];
};

export const defaultBlogImage = "/images/logo-gold.png";

export const blogPosts: BlogPost[] = [
  {
    slug: "neon-loco",
    title: "Neon Loco",
    excerpt:
      "Where Billiards, Dance Performances, and Drag Entertainment Took Over Poblacion, Makati.",
    date: "May 12, 2026",
    image: [...NEON_LOCO_PHOTOS],
    intro:
      "Among the many nightlife events happening across **Poblacion Makati**, Neon Loco at Neon Nights Bar & Club stood out for turning a typical club night into something far more interactive and experience-driven. While the event carried a Cinco de Mayo-inspired theme through its music, visuals, and atmosphere, the real highlight of the night came from the way the venue blended nightlife with social experiences, especially through its billiards setup, dance performances, drag entertainment, and crowd interaction.",
    sections: [
      {
        body: [
          "Unlike larger clubs that focus entirely on packed dancefloors, Neon Nights Bar & Club created a more engaging environment where guests naturally moved between partying, socializing, and playing billiards throughout the evening. The billiards area quickly became one of the busiest and most photographed parts of the venue, acting as both a social centerpiece and visual attraction during the event.",
        ],
      },
      {
        body: [
          "Groups gathered around the pool tables with cocktails in hand while baile-inspired tracks, Latin club edits, and viral party music filled the space. Instead of feeling separated from the party, the billiards section became fully integrated into the nightlife atmosphere giving Neon Loco a more relaxed, interactive identity that stood out within the usual **Makati nightlife** scene.",
        ],
      },
      {
        body: [
          "Adding to the energy of the evening were live dance performances that brought bursts of movement and performance culture into the venue throughout the night. The performances blended naturally with the music direction and crowd energy, helping transition the event from a casual social atmosphere into a more immersive nightlife experience as the night progressed. Rather than dominating the event, the dancers complemented the environment keeping the crowd engaged while maintaining the intimate feel that defined Neon Loco.",
        ],
      },
      {
        body: [
          "This balance between nightlife, performance, and social interaction helped position Neon Nights Bar & Club as more than just another party venue in Poblacion. It appealed to guests looking for a nightlife experience that felt more curated and personality-driven, especially those searching for **bars with billiards in Makati, interactive nightlife spots in Poblacion, clubs with live performances in Manila, best nightlife spots in Makati, where to party in Poblacion, and unique bars in Makati** that combine entertainment and nightlife culture in one space.",
        ],
      },
      {
        body: [
          "Adding even more energy to the event was drag artist **Tamara Halcon**, whose performances became another defining moment of the evening. Tamara moved between stage performances and live crowd interviews, turning guests into part of the entertainment rather than just spectators. The crowd interaction gave the event a spontaneous and community-driven atmosphere that matched the social energy already building around the billiards area.",
        ],
      },
      {
        body: [
          "The combination of billiards, dance performances, drag entertainment, curated music, and intimate crowd interaction gave Neon Loco a nightlife identity that felt more connected and immersive compared to traditional club events. It created the kind of environment where guests stayed engaged even away from the dancefloor something increasingly sought after within the evolving **Poblacion Makati nightlife scene, Manila club culture,** and **social nightlife experiences in Makati.**",
        ],
      },
      {
        body: [
          "Influencers such as **Stifin Clae Pineda**, and **Minho Anabieza** added to the event’s online visibility, with clips of billiards games, dance performances, crowd interviews, and nightlife moments circulating across Instagram and TikTok throughout the night. Their presence reinforced Neon Nights Bar & Club’s growing reputation as one of the more socially driven and visually engaging nightlife venues in Makati, especially among audiences searching for **Instagrammable bars in Makati, viral nightlife events in Manila, TikTok nightlife spots,** and **influencer-approved clubs in Poblacion.**",
        ],
      },
      {
        body: [
          "Rather than relying purely on oversized production or mainstream club formulas, Neon Loco succeeded by creating a nightlife experience centered around interaction, atmosphere, and movement within the space itself. From pool games and cocktails to dance showcases, drag performances, and crowd interviews, every part of the venue contributed to the energy of the night.",
        ],
      },
      {
        body: [
          "For guests exploring **Poblacion bars, Makati nightlife spots, bars with billiards in Manila, clubs with dance performances, LGBTQ+ friendly nightlife in Makati**, and nightlife experiences that feel both stylish and immersive, Neon Nights Bar & Club delivered a version of nightlife that felt distinctly modern, social, and memorable.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogPostImages(post: BlogPost) {
  const { image } = post;

  if (typeof image === "string") {
    const coverImage = image.trim();

    return coverImage ? [coverImage] : [defaultBlogImage];
  }

  return image && image.length > 0 ? image : [defaultBlogImage];
}

export function getBlogPostImage(post: BlogPost) {
  return getBlogPostImages(post)[0];
}
