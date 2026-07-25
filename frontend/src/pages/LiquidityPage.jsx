export default function LiquidityPage({
  LiquidityCard,
  liquidityProps,
}) {
  return (
    <>
      <section className="hero">
        <h1>Liquidity</h1>

        <p>
          Add or remove liquidity from ArcSwap pools.
        </p>

      </section>

      <div className="dashboard">
        <LiquidityCard {...liquidityProps} />
      </div>
    </>
  );
}