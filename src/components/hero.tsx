
export default function Hero() {
  return (
    <section className="bg-[#f7f3f2] px-4 py-10 text-[#1c1b1b] sm:px-8 sm:py-12 lg:px-12 lg:py-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-9 sm:gap-9 lg:gap-13 2xl:gap-16">
        <div className="flex flex-col items-center gap-4 text-center sm:hidden">
          <h1 className="text-[42px] leading-[0.98] font-bold tracking-[-2.5px]">
            Dress with
            <br />
            Local Intention
          </h1>

          <p className="max-w-[340px] text-sm leading-7 text-[#494740]">
            Sneakers, raw denim, winter puffers, jerseys,
            and wool blazers — reserve up to 10 pieces
            online and pay on the spot.
          </p>
        </div>

        <div className="hidden items-center justify-between gap-5 sm:flex">
          <a
            href="#collection"
            className="flex size-[72px] shrink-0 flex-col items-center justify-center rounded-full border border-[#cbc6bd] bg-white font-mono text-[10px] uppercase"
          >
            <span>collect</span>
            <span className="mt-1 text-lg">↗</span>
          </a>

          <h1 className="text-center text-[42px] leading-[1.02] font-bold tracking-[-2.5px] lg:text-[58px] 2xl:text-[68px]">
            Dress with
            <br />
            Local Intention
          </h1>

          <div className="flex shrink-0 items-center">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100"
              className="size-10 rounded-full border-2 border-[#f7f3f2] object-cover"
              alt="Sneakers"
            />

            <img
              src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100"
              className="-ml-3 size-10 rounded-full border-2 border-[#f7f3f2] object-cover"
              alt="Sportswear"
            />

            <a
              href="#collection"
              className="-ml-3 grid size-10 place-items-center rounded-full border-2 border-[#f7f3f2] bg-black text-xl text-white"
            >
              +
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 sm:items-center sm:gap-3 lg:gap-[18px] 2xl:gap-5">
          <a
            href="#featured"
            className="aspect-square overflow-hidden rounded-md border border-[#cbc6bd] sm:hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
              alt="Court Low Sneakers"
              className="size-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </a>

          <a
            href="#collection"
            className="aspect-square overflow-hidden rounded-md border border-[#cbc6bd] sm:hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700"
              alt="Streetwear Lookbook"
              className="size-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </a>

          <a
            href="#collection"
            className="aspect-square overflow-hidden rounded-md border border-[#cbc6bd] sm:hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
              alt="Raw Indigo Denim"
              className="size-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </a>

          <a
            href="#featured"
            className="aspect-square overflow-hidden rounded-md border border-[#cbc6bd] sm:hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
              alt="Wool Blazer"
              className="size-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </a>

          <div className="hidden flex-col gap-3 sm:flex lg:gap-[18px] 2xl:gap-5">
            <a
              href="#collection"
              className="aspect-[4/5] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="https://images.unsplash.com/photo-1544923246-77307dd654cb?w=700"
                alt="Winter Puffer Jacket"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>

            <a
              href="#collection"
              className="aspect-[16/10] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
                alt="Boxy T-shirt"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
          </div>

          <div className="hidden flex-col justify-center sm:flex">
            <a
              href="#collection"
              className="aspect-[3/5] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700"
                alt="Streetwear Editorial"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
          </div>

          <div className="hidden flex-col items-center justify-center gap-5 sm:flex">
            <span className="text-2xl text-[#494740]">✦</span>

            <a
              href="#featured"
              className="aspect-[4/5] w-full overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
                alt="Court Low Sneakers"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>

            <a
              href="#collection"
              className="flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#494740]"
            >
              Discover <span>→</span>
            </a>
          </div>

          <div className="hidden flex-col justify-center sm:flex">
            <a
              href="#collection"
              className="aspect-[3/5] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
                alt="Raw Denim"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
          </div>

          <div className="hidden flex-col gap-3 sm:flex lg:gap-[18px] 2xl:gap-5">
            <a
              href="#featured"
              className="aspect-[4/5] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
                alt="Charcoal Wool Blazer"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>

            <a
              href="#collection"
              className="aspect-[16/10] overflow-hidden rounded-md border border-[#cbc6bd]"
            >
              <img
                src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=700"
                alt="Sports Runners"
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 sm:hidden">
          <a
            href="#collection"
            className="flex items-center gap-3 rounded-full bg-black px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#494740]"
          >
            Discover Collections <span>→</span>
          </a>

          <span className="font-mono text-[10px] text-[#494740]">
            01 · PICKUP
          </span>
        </div>

        <div className="hidden grid-cols-2 items-end gap-12 sm:grid lg:gap-20">
          <div className="flex flex-col gap-3">
            <span className="text-3xl text-[#cbc6bd]">❝</span>

            <p className="max-w-[450px] text-sm leading-7 text-[#494740] lg:text-base">
              Sneakers, raw denim, winter puffers, jerseys,
              and wool blazers — reserve up to 10 pieces
              online and pay on the spot.
            </p>

            <span className="text-2xl font-bold lowercase">
              northward
            </span>
          </div>

          <a href="#featured" className="flex flex-col gap-3">
            <div className="flex items-center justify-between font-mono text-xs tracking-wider">
              <div>
                <span className="text-3xl font-bold tracking-tight">
                  01
                </span>
                <span className="ml-2">LOCAL PICKUP</span>
              </div>

              <span>↗</span>
            </div>

            <p className="max-w-[400px] text-xl leading-snug font-semibold lg:text-2xl">
              Curated Wardrobe Essentials Ready for Same-Day Collection
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
