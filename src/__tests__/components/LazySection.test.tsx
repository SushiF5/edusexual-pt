import React from "react";
import { render, screen, act } from "@testing-library/react";
import { LazySection } from "@/components/LazySection";

jest.mock("@/i18n/context", () => ({
  useI18n: () => ({
    t: {
      loadingTopic: "A carregar tópico…",
    },
  }),
}));

describe("LazySection", () => {
  it("renders children immediately when IntersectionObserver is unavailable", () => {
    render(
      <LazySection title="Test Topic">
        <div data-testid="child">Topic content</div>
      </LazySection>
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
    expect(screen.getByText("Topic content")).toBeInTheDocument();
  });

  const setIntersectionObserver = (
    mock: typeof IntersectionObserver | undefined
  ) => {
    Object.defineProperty(globalThis, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: mock,
    });
  };

  it("renders skeleton placeholder when IntersectionObserver is available", () => {
    const mockObserver = {
      observe: jest.fn(),
      disconnect: jest.fn(),
    };
    const originalIO = globalThis.IntersectionObserver;
    setIntersectionObserver(
      jest.fn(() => mockObserver) as unknown as typeof IntersectionObserver
    );

    render(
      <LazySection title="Test Topic">
        <div data-testid="child">Topic content</div>
      </LazySection>
    );

    expect(screen.queryByTestId("child")).not.toBeInTheDocument();
    expect(screen.getByRole("status", { name: /a carregar tópico…: test topic/i })).toBeInTheDocument();

    setIntersectionObserver(originalIO);
  });

  it("renders children after intersection is triggered", () => {
    let intersectCallback: (entries: Array<{ isIntersecting: boolean }>) => void = () => {};
    const mockObserver = {
      observe: jest.fn(),
      disconnect: jest.fn(),
    };
    const originalIO = globalThis.IntersectionObserver;
    setIntersectionObserver(
      jest.fn((cb: (entries: Array<{ isIntersecting: boolean }>) => void) => {
        intersectCallback = cb;
        return mockObserver;
      }) as unknown as typeof IntersectionObserver
    );

    render(
      <LazySection title="Test Topic">
        <div data-testid="child">Topic content</div>
      </LazySection>
    );

    expect(screen.queryByTestId("child")).not.toBeInTheDocument();

    act(() => {
      intersectCallback([{ isIntersecting: true }]);
    });

    expect(screen.getByTestId("child")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    setIntersectionObserver(originalIO);
  });

  it("uses loadingTopic label when title is not provided", () => {
    const mockObserver = {
      observe: jest.fn(),
      disconnect: jest.fn(),
    };
    const originalIO = globalThis.IntersectionObserver;
    setIntersectionObserver(
      jest.fn(() => mockObserver) as unknown as typeof IntersectionObserver
    );

    render(
      <LazySection>
        <div data-testid="child">Content</div>
      </LazySection>
    );

    expect(screen.getByRole("status", { name: /a carregar tópico…/i })).toBeInTheDocument();

    setIntersectionObserver(originalIO);
  });
});
