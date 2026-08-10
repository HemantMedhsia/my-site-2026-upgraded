import universityLogo from "../../assets/Images/HelperImgs/image.jpg";

/** Which lucide icon represents each chapter of the journey. */
export type EduIcon = "sprout" | "compass" | "code" | "pause" | "rocket";

export interface EducationItem {
    year: string;
    degree: string;
    institution: string;
    location: string;
    logo: string;
    story: string;
    /** short poetic label for the milestone node */
    chapter: string;
    icon: EduIcon;
}

const educationData: EducationItem[] = [
    {
        year: "2003 - 2017",
        degree: "From Primary to 10th Grade",
        institution: "Sanatan Dharam Inter College",
        location: "Varanasi, India",
        logo: universityLogo,
        chapter: "The First Spark",
        icon: "sprout",
        story: "This was where my journey truly began. Through classrooms, chalkboards, and curiosity, I discovered the power of questions. It wasn't about having all the answers — it was about the hunger to find them. The early spark of tech curiosity was ignited here.",
    },
    {
        year: "2017 - 2019",
        degree: "Intermediate (11th–12th)",
        institution: "Sanatan Dharam Inter College",
        location: "Varanasi, India",
        logo: universityLogo,
        chapter: "Finding My Logic",
        icon: "compass",
        story: "During these years, I took my first real steps into the world of computers. I wasn't just attending classes — I was debugging life lessons. I learned that logic and creativity go hand in hand. My keyboard slowly started to feel like a sword.",
    },
    {
        year: "2019 - 2022",
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "MGKVP University",
        location: "Varanasi, India",
        logo: universityLogo,
        chapter: "Building Foundations",
        icon: "code",
        story: "University life wasn't just about books or assignments — it was about building my foundation. I spent nights debugging errors and days chasing deadlines. This is where coding transformed from a subject into a passion, and tech became my second language.",
    },
    {
        year: "2022 - 2023",
        degree: "Career Break",
        institution: "Preparing for MCA",
        location: "Varanasi, India",
        logo: universityLogo,
        chapter: "The Quiet Reset",
        icon: "pause",
        story: "A pause doesn't mean the journey stops — it means preparation begins. I took this time to sharpen my skills, learn beyond the curriculum, and mentally gear up for what was coming next. Growth happens in silence.",
    },
    {
        year: "2023 - 2025",
        degree: "Master of Computer Applications (MCA)",
        institution: "Vellore Institute of Technology",
        location: "Bhopal, India",
        logo: universityLogo,
        chapter: "The Transformation",
        icon: "rocket",
        story: "The journey elevated here. Surrounded by code, peers, and mentors, I turned problems into projects and concepts into creations. Every line I wrote brought me closer to the developer I've always aspired to be. This is not just education — it's transformation.",
    },
];

const reverseEducationData: EducationItem[] = [...educationData].reverse();

export { educationData, reverseEducationData };
