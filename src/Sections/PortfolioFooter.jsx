const inlineLink = "text-paper underline underline-offset-4 decoration-line-strong hover:decoration-paper";

export default function PortfolioFooter() {
    return (
        <footer className="bg-surface border-t border-line">
            <div className="max-w-[1040px] mx-auto px-6 py-24 lg:py-30">
                <p className="mb-5 font-mono text-[13px] uppercase tracking-[0.04em] text-muted">
                    I’m most active on{" "}
                    <a href="https://www.instagram.com/officialtomj/" target="_blank" rel="noopener noreferrer" className={inlineLink}>Instagram</a>
                    {" "}and{" "}
                    <a href="https://www.linkedin.com/in/thomas-johnston3301ab/" target="_blank" rel="noopener noreferrer" className={inlineLink}>LinkedIn</a>.
                    {" "}For contact, please email
                </p>
                <a
                    href="mailto:tomwritescode@proton.me"
                    className="inline-block font-display font-medium text-4xl sm:text-6xl lg:text-[88px] tracking-[-0.04em] leading-[1.05] border-b-4 border-signal pb-1.5 [overflow-wrap:anywhere]"
                >
                    hi@thomas-johnston.com
                </a>
                <p className="mt-24 font-mono text-xs text-muted">© {new Date().getFullYear()} Thomas Johnston</p>
            </div>
        </footer>
    )
}
