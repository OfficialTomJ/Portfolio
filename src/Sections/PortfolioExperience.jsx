import Card from '../Components/CardExp.tsx'
import SectionHeader from '../Components/SectionHeader.tsx'
import APPLE from "../../public/AppleLogo.png";
import PROPEX from "../../public/PropexLogo.png";
import BLVCK from "../../public/BlvckLogo.png";
import HYPERLAX from "../../public/HyperlaxLogo.png";

export default function PortfolioExperience() {
    return (
        <section className="py-12">
            <SectionHeader index="02" title="Experience" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card logo={APPLE} logoClassName="h-11" title="Apple Foundation" subheading="Program"/>
                <Card logo={PROPEX} logoClassName="h-9" title="Propex Derivatives" subheading="Proprietary Trading"/>
                <Card logo={BLVCK} logoClassName="h-9" title="BLVCK Paris" subheading="E-Commerce"/>
                <Card logo={HYPERLAX} logoClassName="h-7" title="Hyperlax" subheading="Creative Agency"/>
            </div>
        </section>
    )
}
