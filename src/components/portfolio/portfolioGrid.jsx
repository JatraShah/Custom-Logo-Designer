import { portfolioData, portfolioPageContent } from '../../data/portfolioData';

const portfolioRows = [];
for (let index = 0; index < portfolioData.length; index += 2) {
  portfolioRows.push(portfolioData.slice(index, index + 2));
}

export default function PortfolioGrid() {
  return (
    <section aria-label={portfolioPageContent.gridAriaLabel}>
      <div className="brand-container py-12 md:py-subpage-y">
        {portfolioRows.map((row, rowIndex) => (
          <div key={row[0].id}>
            <div className="grid grid-cols-1 gap-[clamp(14px,1.4vw,26px)] md:grid-cols-2">
              {row.map((item) => (
                <article
                  key={item.id}
                  style={{ backgroundColor: item.bgColor }}
                  className="group flex aspect-[1.65/1] w-full cursor-pointer items-center justify-center rounded-brand-md p-[clamp(24px,3.5vw,60px)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-brand-card"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="block max-h-[72%] max-w-[80%] h-auto w-auto select-none object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </article>
              ))}
            </div>

            {rowIndex < portfolioRows.length - 1 && (
              <hr className="my-[clamp(16px,1.6vw,30px)] border-0 border-t border-dashed border-brand-divider" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
