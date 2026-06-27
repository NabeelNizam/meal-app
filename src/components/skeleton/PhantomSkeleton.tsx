"use client";

import { useEffect } from "react";

type PhantomSkeletonProps = {
  children: React.ReactNode;
  className?: string;
  count?: number;
  countGap?: number;
  label?: string;
};

export default function PhantomSkeleton({
  children,
  className,
  count,
  countGap,
  label = "Loading content",
}: PhantomSkeletonProps) {
  useEffect(() => {
    void import("@aejkatappaja/phantom-ui");
  }, []);

  return (
    <phantom-ui
      loading
      class={className}
      count={count}
      count-gap={countGap}
      fallback-radius={8}
      background-color="rgba(221, 184, 146, 0.34)"
      shimmer-color="rgba(255, 255, 255, 0.52)"
      duration={1.25}
      loading-label={label}
    >
      {children}
    </phantom-ui>
  );
}
