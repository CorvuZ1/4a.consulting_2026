"use client";

import { cn } from "~/utils/cn";
import { Container } from "~/components/container/container";
import { Icon } from "~/components/icon/icon";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "~/hooks/store";
import { setIsTimerDone } from "~/store/slices/app-slice";

export interface TimerProps {
  className?: string;
}

export const Timer = (props: TimerProps) => {
  const { className } = props;
  const dispatch = useAppDispatch();

  const INITIAL_SECONDS = 120;
  const WARNING_THRESHOLD = 30;

  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) {
      dispatch(setIsTimerDone(true));
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        const newValue = prev - 1;

        if (newValue <= WARNING_THRESHOLD && newValue > 0) {
          setIsWarning(true);
        }

        if (newValue <= 0) {
          clearInterval(timer);
          setIsWarning(false);
          return 0;
        }

        return newValue;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTime = (seconds: number) => {
    const date = new Date(seconds * 1000);
    return date.toLocaleTimeString("ru-RU", {
      minute: "2-digit",
      second: "2-digit",
      timeZone: "UTC",
    });
  };

  return (
    <div
      className={cn("bg-timer-background pt-2 pb-2 text-3xs xs:pb-3 lg:pb-4", className)}
      data-component="timer"
    >
      <Container className="text-center">
        <div className="mb-1 font-semibold leading-[130%] xs:text-xs lg:text-lg lg:mb-1">
          Успейте открыть пробную неделю
        </div>
        <span
          className={cn(
            "text-timer leading-[110%] font-raleway text-2xl inline-flex items-baseline gap-x-2.5 mx-auto xs:text-4xl lg:text-6xl",
            isWarning && "animate-timer-flashing"
          )}
        >
          <Icon name="star" width={14} />
          <span>{formatTime(secondsLeft)}</span>
          <Icon name="star" width={14} />
        </span>
      </Container>
    </div>
  );
};
