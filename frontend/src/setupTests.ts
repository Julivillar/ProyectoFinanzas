// src/setupTests.ts
import "@testing-library/jest-dom";

// Mock ResizeObserver para Recharts y otros
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).ResizeObserver = ResizeObserver;
