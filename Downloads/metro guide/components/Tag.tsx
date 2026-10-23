import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function Tag({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return <span className={cn("tag", className)} {...props} />;
}
