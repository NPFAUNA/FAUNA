            Thank you to our Partners and Sponsors that support our work!
          </h2>
        </div>
        <div className="relative w-full overflow-hidden" aria-label="FAUNA partners and sponsors">
          <div className="sponsor-marquee flex w-max items-center gap-6 px-3">
            {[...sponsors, ...sponsors].map((sponsor, index) => (
              <div
                key={`${sponsor.name}-${index}`}
                className="flex h-28 w-52 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-white px-5 py-4 shadow-sm"
                aria-label={sponsor.name}
              >
                <span className={`text-center font-extrabold leading-tight ${sponsor.style}`}>
                  {sponsor.name}
                </span>
              </div>
            ))}
          </div>
        </div>
        <style jsx>{`
          .sponsor-marquee {
            animation: sponsor-scroll 48s linear infinite;
          }
          .sponsor-marquee:hover {
            animation-play-state: paused;
          }
          @keyframes sponsor-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          @media (prefers-reduced-motion: reduce) {
            .sponsor-marquee { animation: none; flex-wrap: wrap; justify-content: center; width: 100%; }
          }
        `}</style>
      </section>
    </main>
  )
}

