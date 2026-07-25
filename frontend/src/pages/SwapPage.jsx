export default function SwapPage({
  SwapCard,
  swapProps,
}) {
  return (
    <>
      <section className="hero">
        <h1>Trade on ArcSwap</h1>

        <p>
          Fast, Secure & Permissionless swapping on ArcChain.
        </p>

        <button
          className="hero-btn"
          onClick={() =>
            document
              .querySelector(".dashboard")
              ?.scrollIntoView({
                behavior: "smooth",
              })
          }
        >
          Start Swapping →
        </button>
      </section>

      <div className="dashboard">
        <SwapCard {...swapProps} />
      </div>
    </>
  );
}