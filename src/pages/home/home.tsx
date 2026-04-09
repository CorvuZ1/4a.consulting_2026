import { Container } from "~/components/container/container";
import { Guarantee } from "~/components/guarantee/guarantee";
import { TariffForm } from "~/components/tariff-form/tariff-form";
import { Timer } from "~/components/timer/timer";

export const HomePage = () => {
  return (
    <div>
      <section>
        <Timer className="mb-5 lg:mb-13" />

        <Container>
          <h1 className="text-m font-bold leading-[110%] xs:text-lg mb-6 xs:mb-5 lg:mb-27.5 lg:text-6xl lg:tracking-[1%]">
            Выбери подходящий для&nbsp;себя <span className="text-accent">тариф</span>
          </h1>
          <TariffForm className="mb-5 xs:mb-5.5 lg:mb-16.5" />
          <Guarantee />
        </Container>
      </section>
    </div>
  );
};
