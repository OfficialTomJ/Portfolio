import TopBar from '../Components/TopBar'
import PortfolioHead from '../Sections/PortfolioHead'
import PortfolioProjects from '../Sections/PortfolioProjects'
import PortfolioExperience from '../Sections/PortfolioExperience'
import PortfolioMedia from '../Sections/PortfolioMedia'
import PortfolioFooter from '../Sections/PortfolioFooter'

export default function Home() {
  return (
    <>
      <main className="max-w-[1040px] mx-auto px-6 pb-24">
        <TopBar />
        <PortfolioHead />
        <PortfolioProjects />
        <PortfolioExperience />
        <PortfolioMedia />
      </main>
      <PortfolioFooter />
    </>
  );
}
