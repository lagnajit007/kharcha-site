import { Container, Eyebrow, Illustration } from "@/components/base";

export function Problem() {
  return (
    <section className="section challenge" aria-labelledby="problem">
      <Container>
        <div className="challenge-inner">
          <Eyebrow>The problem</Eyebrow>
          <h2 id="problem" className="words">
            <span className="muted-line">
              Your bank app only says “₹20 paid to Sharma Tea Stall.” Was it
              chai, biscuits, or a split with a friend?
            </span>{" "}
            <span>Kharcha helps you remember the actual stuff you bought.</span>
          </h2>
          <div className="challenge-art">
            <Illustration name="problem-tangle" />
          </div>
        </div>
      </Container>
    </section>
  );
}
