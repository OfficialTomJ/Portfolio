import TopBar from '../../Components/TopBar'
import PortfolioHead from '../../Sections/PortfolioHead'
import PortfolioProjects from '../../Sections/PortfolioProjects'
import PortfolioExperience from '../../Sections/PortfolioExperience'
import PortfolioMedia from '../../Sections/PortfolioMedia'
import PortfolioCertificates from '../../Sections/PortfolioCertificates'
import PortfolioFooter from '../../Sections/PortfolioFooter'

export default function Portfolio() {
  return (
    <>
      <main className="max-w-[1040px] mx-auto px-6">
        <TopBar />
        <PortfolioHead />
        <PortfolioProjects />
        <PortfolioExperience />
        <PortfolioMedia />
        <PortfolioCertificates />
      </main>
      <PortfolioFooter />
    </>
  );
}
