import { toast as sonnerToast } from "sonner";

type ToastInput = {
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
};

export function toast({ title, description, variant }: ToastInput) {
  const msg = title ?? description ?? "";
  if (variant === "destructive") {
    sonnerToast.error(msg, { description: title ? description : undefined });
  } else {
    sonnerToast(msg, { description: title ? description : undefined });
  }
}

export function useToast() {
  return { toast, dismiss: () => {}, toasts: [] as any[] };
}
