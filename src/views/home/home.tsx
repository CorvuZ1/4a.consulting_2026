import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Container } from "~/components/container/container";
import { Guarantee } from "~/components/guarantee/guarantee";
import { TariffForm } from "~/components/tariff-form/tariff-form";
import { Timer } from "~/components/timer/timer";
import { getAllTariffs } from "~/services/tariffs";

export const HomePage = () => {
  const allTariffsPromise = getAllTariffs();

  return (
    <div>
      <section>
        <Timer className="mb-5 lg:mb-13" />

        <Container>
          <ErrorBoundary
            fallback={
              <p className="text-attention my-10">
                Произошла ошибка при загрузке тарифов.
              </p>
            }
          >
            <Suspense>
              <h1 className="text-m font-bold leading-[110%] xs:text-lg mb-6 xs:mb-5 lg:mb-27.5 lg:text-6xl lg:tracking-[1%]">
                Выбери подходящий для&nbsp;себя <span className="text-accent">тариф</span>
              </h1>
              <TariffForm
                tariffsPromise={allTariffsPromise}
                className="mb-5 xs:mb-5.5 lg:mb-16.5"
              />
            </Suspense>
          </ErrorBoundary>
          <Guarantee />
        </Container>
      </section>
    </div>
  );
};
