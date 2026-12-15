import Card from '../Components/Card.tsx'
import SectionHeader from '../Components/SectionHeader.tsx'
import CHRONICLES from "../../public/CHRONICLES-BG.png";
import VISION from "../../public/VISION-BG.png";
import BLVCK from "../../public/BLVCK-BG.png";
import OVERBOOKD from "../../public/OVERBOOKD-BG.png";

const projects = [
  { image: CHRONICLES, title: "Chronicles", subheading: "Full-stack Platform", link: "https://mentor.thomas-johnston.com/", imagePosition: "object-left-top" },
  { image: VISION, title: "VISION", subheading: "iOS App", link: "/blog/vision-ios" },
  { image: BLVCK, title: "BLVCK Paris", subheading: "E-Commerce", link: "/blog/blvck-paris" },
  { image: OVERBOOKD, title: "Overbookd", subheading: "Web App", link: "/blog/overbookd" },
];

export default function PortfolioProjects() {
    return (
        <section className="py-12">
            <SectionHeader index="01" title="Projects" aside={`${projects.length} case studies`} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10">
                {projects.map((project, i) => (
                    <Card key={project.title} index={String(i + 1).padStart(2, "0")} {...project} />
                ))}
            </div>
        </section>
    )
}
