import { Container, Eyebrow, Illustration } from "@/components/base";

export function Problem() {
  return (
    <section className="section challenge" aria-labelledby="problem">
      <Container>
        <div className="challenge-inner">
          <Eyebrow>The problem</Eyebrow>
          <h2 id="problem" className="words">
            <span className="muted-line">
              ₹20 at the tea stall. Was it chai, biscuits or both?
            </span>{" "}
            Your bank statement only shows the shop. Kharcha remembers the
            items.
          </h2>
          <div className="challenge-art">
            <Illustration name="problem-tangle" />
          </div>
        </div>
      </Container>
    </section>
  );
}
