
const TickerStrip = () => {
  return (
<div className="w-full bg-light-primary text-light-on-primary py-3.5 overflow-hidden capitalize">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 font-display text-sm sm:text-base font-semibold tracking-tight">
          <span>reserve up to 10</span>
          <span className="text-light-on-primary-container">✦</span>
          <span>pickup code</span>
          <span className="text-light-on-primary-container">✦</span>
          <span>pay in store</span>
          <span className="text-light-on-primary-container">✦</span>
          <span>24h local hold</span>
        </div>
      </div>
  )
}

export default TickerStrip
