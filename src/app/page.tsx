import Image from "next/image";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Shop", href: "#shop" },
  { label: "Testimonials", href: "#testimonial" },
  { label: "Blog", href: "#blog" },
];

const products = [
  {
    name: "Lime Spark",
    note: "Bright citrus, clean bubbles, and a cool green finish.",
    price: "$4.99",
    image: "/drinks/dringin-lime.png",
    background: "#FCF3DF",
    wash: "#F8EFD4",
    accent: "#EED12D",
  },
  {
    name: "Berry Burst",
    note: "Deep berry flavor with a soft, naturally sweet lift.",
    price: "$5.49",
    image: "/drinks/dringin-berry.png",
    background: "#EEE5F0",
    wash: "#E4D2E8",
    accent: "#8B2450",
  },
  {
    name: "Citrus Crush",
    note: "Orange-forward refreshment for long, hot afternoons.",
    price: "$4.79",
    image: "/drinks/dringin-orange.png",
    background: "#FAE4D6",
    wash: "#F6D3BE",
    accent: "#F15C22",
  },
];

const footerColumns = [
  ["About Dringin", "Our Story", "Ingredients", "Sustainability"],
  ["Fresh Blends", "Lime Spark", "Berry Burst", "Citrus Crush"],
  ["Shop", "Bundles", "Gift Packs", "Store Locator"],
  ["Support", "Contact", "Shipping", "Track Order"],
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
    >
      <path
        d="M5 12h13m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlobeIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
    >
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M4 12h16M12 4c2.4 2.2 3.5 4.8 3.5 8S14.4 17.8 12 20c-2.4-2.2-3.5-4.8-3.5-8S9.6 6.2 12 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Dringin home">
      <Image
        src="/dringin-logo.svg"
        alt=""
        width={34}
        height={40}
        className="h-10 w-auto"
        unoptimized
      />
      <span className="text-3xl font-black uppercase text-[#9FE870]">
        Dringin
      </span>
    </a>
  );
}

function LoginIcon({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/icons/login.svg"
      alt=""
      width={20}
      height={20}
      className={className}
      unoptimized
    />
  );
}

function CartGraphic({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/icons/cart.svg"
      alt=""
      width={20}
      height={20}
      className={className}
      unoptimized
    />
  );
}

function ShopButton({
  href = "#shop",
  label = "Shop Now",
  wide = false,
}: {
  href?: string;
  label?: string;
  wide?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex h-14 items-center rounded-lg bg-[#FF6321] pl-7 text-xl font-bold text-white shadow-[0_18px_35px_rgba(146,49,8,0.22)] transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#FF6321]/30 ${
        wide ? "w-full" : "min-w-56"
      }`}
    >
      <span className="flex-1 text-left">{label}</span>
      <span className="mr-1 flex h-12 w-14 items-center justify-center rounded-md bg-[#EB4F0D] transition-colors group-hover:bg-[#D84206]">
        <ArrowIcon className="h-7 w-7" />
      </span>
    </a>
  );
}

function HeroGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-grid absolute inset-0 opacity-70" />
      <div className="absolute -left-48 -top-44 h-[28rem] w-[52rem] rotate-12 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute bottom-12 right-0 h-[20rem] w-[42rem] -rotate-12 rounded-full bg-[#9FE870]/16 blur-3xl" />
      <div className="absolute left-0 top-0 grid h-full w-full grid-cols-8 grid-rows-7 opacity-45 md:grid-cols-12">
        {Array.from({ length: 28 }).map((_, index) => (
          <span
            key={index}
            className={`h-14 w-14 border border-white/10 bg-[#24A832]/20 ${
              [3, 6, 13, 18, 23].includes(index) ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <article
      className="relative min-h-[34rem] overflow-hidden rounded-3xl px-8 pt-8 shadow-[0_24px_55px_rgba(20,51,0,0.08)]"
      style={{ backgroundColor: product.background }}
    >
      <div className="absolute inset-x-0 bottom-4 mx-auto flex w-[86%] flex-col gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <span
            key={index}
            className="h-24 rounded-full"
            style={{ backgroundColor: product.wash }}
          />
        ))}
      </div>
      <p
        className="relative z-10 text-7xl font-black uppercase leading-[0.85] text-[#163300]/20 md:text-8xl"
        style={{ color: product.accent }}
      >
        Fresh
      </p>
      <Image
        src={product.image}
        alt={`${product.name} bottle`}
        width={360}
        height={520}
        className="relative z-10 mx-auto -mt-10 h-[25rem] w-auto object-contain"
        unoptimized
      />
      <div className="relative z-20 -mt-10 flex min-h-28 items-center justify-between gap-5 rounded-[1.4rem] bg-white px-6 py-5 text-[#163300] shadow-[0_18px_45px_rgba(20,51,0,0.1)]">
        <div>
          <h3 className="text-4xl font-black leading-none">{product.name}</h3>
          <p className="mt-2 max-w-56 text-lg font-medium leading-5 text-[#163300]/65">
            {product.note}
          </p>
        </div>
        <div className="rounded-full bg-[#163300] px-5 py-3 text-2xl font-bold text-white">
          {product.price}
        </div>
      </div>
    </article>
  );
}

function PromoCard({
  image,
  title,
  copy,
}: {
  image: string;
  title: string;
  copy: string;
}) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-[0_28px_70px_rgba(20,51,0,0.1)]">
      <Image
        src={image}
        alt=""
        width={900}
        height={620}
        className="h-80 w-full object-cover"
        unoptimized
      />
      <div className="px-8 pb-8 pt-7">
        <h3 className="text-6xl font-black leading-[0.9] text-[#163300]">
          {title}
        </h3>
        <p className="mt-5 text-2xl font-medium leading-7 text-[#6b7280]">
          {copy}
        </p>
        <div className="mt-7">
          <ShopButton wide />
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FDFDFD] font-sans text-[#163300]">
      <section
        id="home"
        className="relative min-h-[58rem] overflow-hidden bg-[#163300] px-5 pt-6 text-white md:min-h-[60.625rem] md:px-9"
      >
        <HeroGrid />

        <header className="relative z-40 mx-auto flex max-w-[85.5rem] items-center justify-between gap-5">
          <div className="flex min-w-0 items-center gap-7">
            <Logo />
            <button className="hidden h-10 items-center gap-2 rounded-full px-2 text-lg font-black uppercase text-white transition-colors hover:bg-white/10 md:inline-flex">
              <GlobeIcon className="h-5 w-5" />
              Eng
              <span aria-hidden="true" className="text-base">
                v
              </span>
            </button>
          </div>

          <nav
            className="hidden rounded-full bg-white p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.16)] lg:block"
            aria-label="Primary navigation"
          >
            <ul className="flex items-center gap-1">
              {navItems.map((item, index) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`flex h-9 items-center rounded-full px-5 text-lg font-black transition-colors ${
                      index === 0
                        ? "bg-[#F7F7F7] text-[#163300]"
                        : "text-[#163300] hover:bg-[#F1F5EA]"
                    }`}
                  >
                    {index === 0 && (
                      <span className="mr-3 h-2 w-2 rounded-full bg-[#FF6321]" />
                    )}
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#footer"
                  className="ml-1 flex h-9 items-center gap-2 rounded-full bg-[#FF6321] px-5 text-lg font-black text-white transition-colors hover:bg-[#EB4F0D]"
                >
                  Contact Us
                  <ArrowIcon className="h-4 w-4 -rotate-45" />
                </a>
              </li>
            </ul>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#footer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#F7F7F7] px-5 text-lg font-bold text-[#1F1F1F] shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-transform hover:-translate-y-0.5"
            >
              Sign In
              <LoginIcon className="h-5 w-5" />
            </a>
            <a
              href="#shop"
              aria-label="Open cart"
              className="inline-flex h-12 w-24 items-center justify-center rounded-full bg-[#9FE870] text-[#163300] shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-transform hover:-translate-y-0.5"
            >
              <CartGraphic className="h-6 w-6" />
            </a>
          </div>

          <a
            href="#shop"
            className="inline-flex h-11 w-16 items-center justify-center rounded-full bg-[#9FE870] text-[#163300] md:hidden"
            aria-label="Open cart"
          >
            <CartGraphic className="h-6 w-6" />
          </a>
        </header>

        <div className="relative z-10 mx-auto mt-8 h-[49rem] max-w-[85.5rem] md:h-[52.5rem]">
          <h1 className="pointer-events-none absolute left-1/2 top-[6.1rem] z-10 w-full -translate-x-1/2 text-center text-[5.8rem] font-black uppercase leading-[0.8] text-[#D8CB38] sm:text-[8.2rem] md:top-[7.2rem] md:text-[13rem] lg:text-[16.4rem]">
            Your Drink
          </h1>

          <p className="pointer-events-none absolute left-1/2 top-[24rem] z-10 w-full -translate-x-1/2 text-center text-[5.6rem] font-black uppercase leading-[0.82] text-[#75A954] sm:text-[8.2rem] md:top-[29.6rem] md:text-[13rem] lg:text-[16rem]">
            Ultimate
          </p>

          <Image
            src="/drinks/hero-juicy-can.png"
            alt="Juicy fresh drink can with fruit splash"
            width={760}
            height={900}
            priority
            className="absolute left-1/2 top-[6.2rem] z-20 h-[36rem] w-auto -translate-x-1/2 object-contain drop-shadow-[0_42px_45px_rgba(0,0,0,0.35)] md:top-[3.6rem] md:h-[45rem]"
            unoptimized
          />

          <div className="absolute left-0 top-[23.5rem] z-30 hidden w-[16.25rem] rounded-[1.25rem] bg-[#9FE870] p-3 shadow-[24px_16px_74px_rgba(12,26,1,0.55)] sm:block md:left-[4rem] md:top-[25.6rem]">
            <Image
              src="/drinks/dringin-orange.png"
              alt="Citrus Crush bottle"
              width={360}
              height={520}
              className="mx-auto -mt-12 h-44 w-auto rotate-[-17deg] object-contain"
              unoptimized
            />
            <div className="rounded-2xl bg-white p-3 text-[#163300]">
              <p className="text-[1.65rem] font-black uppercase leading-6">
                A refreshing drink made from pure fruit juice
              </p>
              <a
                href="#shop"
                className="mt-4 flex h-12 items-center rounded-md bg-[#FF6321] pl-4 text-lg font-black uppercase text-white"
              >
                <span className="flex-1">Shop Now</span>
                <span className="mr-1 flex h-10 w-12 items-center justify-center rounded-md bg-[#EB4F0D]">
                  <ArrowIcon className="h-6 w-6" />
                </span>
              </a>
            </div>
          </div>

          <div className="absolute right-2 top-[31rem] z-20 hidden h-60 items-end justify-center lg:flex">
            <Image
              src="/drinks/dringin-berry.png"
              alt="Berry Burst bottle"
              width={360}
              height={520}
              className="h-52 w-auto rotate-[18deg] opacity-70 blur-[1px]"
              unoptimized
            />
          </div>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 184"
          preserveAspectRatio="none"
          className="absolute bottom-[-1px] left-0 right-0 z-30 h-36 w-full md:h-[11.5rem]"
        >
          <path
            d="M0 62C132 42 252 16 413 28C559 39 619 74 759 59C872 47 910 10 1057 1C1205 -8 1325 24 1440 32V184H0V62Z"
            fill="#FDFDFD"
          />
        </svg>
      </section>

      <section
        id="products"
        className="relative min-h-[58rem] overflow-hidden bg-[#FDFDFD] px-5 pb-[28rem] pt-24 md:px-9 md:pb-[30rem] md:pt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-12rem] left-1/2 h-[34.625rem] w-[100vw] min-w-[90rem] -translate-x-1/2 bg-[url('/design/red-contour-band.svg')] bg-[length:100%_100%] bg-no-repeat"
        />

        <div className="relative z-10 mx-auto grid max-w-[85.5rem] items-start gap-12 lg:grid-cols-[34rem_1fr]">
          <div className="max-w-2xl">
            <h2 className="text-7xl font-black uppercase leading-[0.88] text-[#730414] md:text-8xl lg:text-[7.9rem]">
              Fresh tasty drinks for you
            </h2>
            <p className="mt-8 max-w-xl text-2xl font-bold leading-7 text-[#252525] md:text-3xl md:leading-9">
              Experience the perfect blend of flavor and refreshment with every
              sip, crafted to energize your day and keep you feeling good.
            </p>
            <div className="mt-10">
              <ShopButton />
            </div>
          </div>

          <div className="relative hidden min-h-[38rem] lg:block">
            <Image
              src="/drinks/dringin-lime.png"
              alt="Lime Spark bottle"
              width={360}
              height={520}
              className="absolute -left-6 top-10 h-48 w-auto object-contain blur-sm"
              unoptimized
            />
            <Image
              src="/drinks/dringin-ultimate.png"
              alt="Dringin Ultimate bottle"
              width={520}
              height={820}
              className="relative z-10 ml-auto h-[38rem] w-auto object-contain drop-shadow-[0_35px_45px_rgba(40,10,10,0.2)]"
              unoptimized
            />
          </div>
        </div>
      </section>

      <section
        id="shop"
        className="relative min-h-[54rem] overflow-hidden bg-[#FDFDFD] px-5 py-24 md:px-9 md:py-32"
      >
        <div className="absolute inset-x-0 bottom-10 z-0 text-center text-[9rem] font-black uppercase leading-none text-[#8D329E] md:text-[16rem] lg:text-[20rem]">
          Drink Fresh
        </div>

        <div className="relative z-10 mx-auto max-w-[85.5rem]">
          <div className="max-w-3xl">
            <h2 className="text-7xl font-black uppercase leading-[0.88] text-[#6B005A] md:text-8xl lg:text-[7.7rem]">
              Wholesome for the body
            </h2>
            <p className="mt-7 max-w-xl text-3xl font-medium leading-9 text-[#252525]">
              Wholesome refreshment that goes beyond taste, giving your body the
              balance and vitality it needs to thrive every day.
            </p>
          </div>

          <div className="absolute right-[10%] top-20 z-10 hidden h-[34rem] w-[26rem] rotate-[13deg] bg-[#CFCFCF] lg:block" />
          <div className="relative z-20 mt-20 flex min-h-[34rem] items-center justify-center lg:justify-end">
            <Image
              src="/drinks/dringin-berry.png"
              alt="Berry Burst bottle"
              width={360}
              height={520}
              className="h-[34rem] w-auto rotate-[-12deg] object-contain opacity-0 drop-shadow-[0_36px_45px_rgba(80,0,50,0.24)]"
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#EFF7F4] px-5 py-24 md:px-9 md:py-32">
        <div className="absolute -left-28 bottom-[-8rem] h-72 w-72 rotate-[-14deg] opacity-45 blur-sm">
          <Image
            src="/drinks/dringin-mint.png"
            alt=""
            fill
            className="object-contain"
            unoptimized
          />
        </div>
        <div className="absolute -right-24 bottom-0 h-72 w-72 rotate-[16deg] opacity-45 blur-sm">
          <Image
            src="/drinks/dringin-orange.png"
            alt=""
            fill
            className="object-contain"
            unoptimized
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[85.5rem]">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="text-3xl font-bold text-[#FF6321]">Fresh picks</p>
            <h2 className="mt-5 text-7xl font-black leading-[0.92] text-[#507C37] md:text-8xl lg:text-9xl">
              Explore every fresh flavor
            </h2>
            <p className="mt-7 max-w-2xl text-3xl font-medium leading-9 text-[#252525]">
              Discover endless choices of fresh, tasty drinks crafted to keep
              you energized throughout the day.
            </p>
            <div className="mt-9">
              <ShopButton />
            </div>
          </div>

          <div className="mt-20 grid gap-5 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="testimonial"
        className="bg-[#FDFDFD] px-5 py-24 md:px-9 md:py-32"
      >
        <div className="mx-auto max-w-[85.5rem]">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-7xl font-black leading-[0.92] text-[#163300] md:text-8xl lg:text-9xl">
              Always refreshes your thirst instantly
            </h2>
            <p className="mx-auto mt-7 max-w-5xl text-3xl font-medium leading-9 text-[#163300]">
              Experience ultimate refreshment with every sip, a drink that not
              only quenches but instantly revitalizes your body, keeping you
              energized, hydrated, and satisfied whenever thirst strikes.
            </p>
          </div>

          <div id="blog" className="mt-20 grid scroll-mt-24 gap-5 lg:grid-cols-2">
            <PromoCard
              image="/drinks/promo-coolers.png"
              title="Stay cool anywhere"
              copy="Discover our handpicked products designed to keep you fresh, cool, and comfortable in the heat."
            />
            <PromoCard
              image="/drinks/promo-summer.png"
              title="Beat the summer sun"
              copy="Beat the scorching summer sun with specially recommended refreshing and energizing products."
            />
          </div>
        </div>
      </section>

      <footer
        id="footer"
        className="relative overflow-hidden bg-[#FDFDFD] px-5 pb-16 pt-20 text-[#163300] md:px-20"
      >
        <div className="absolute inset-x-5 top-8 text-center text-[7rem] font-black uppercase leading-none text-[#8B3597] md:text-[12rem]">
          Dringin
        </div>
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-10 pt-28 md:grid-cols-[1.2fr_1fr] lg:grid-cols-[1fr_1fr_1fr_1fr_1fr]">
            {footerColumns.map((column) => (
              <ul key={column[0]} className="space-y-3">
                {column.map((item, index) => (
                  <li key={item}>
                    <a
                      href="#home"
                      className={`text-2xl transition-colors hover:text-[#FF6321] ${
                        index === 0 ? "font-black" : "font-medium"
                      }`}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            ))}

            <div>
              <p className="mb-4 text-2xl font-black">Social</p>
              <div className="flex gap-5">
                {["Fb", "Tw", "Ig", "In"].map((item) => (
                  <a
                    key={item}
                    href="#home"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#163300]/15 text-xl font-black transition-colors hover:border-[#FF6321] hover:text-[#FF6321]"
                    aria-label={`${item} social link`}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-4 rounded-full bg-white px-6 py-3 text-center text-xl font-medium shadow-[0_16px_40px_rgba(20,51,0,0.08)] md:flex-row md:items-center md:justify-center">
            <span>Privacy Policy</span>
            <span>Terms & Conditions</span>
            <span>Copyright 2026 Dringin</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
