interface Props {
  variant: "success" | "error";
  message: string;
}

export function Notification({ variant, message }: Props) {
  const variantClassName =
    variant === "success"
      ? "border-green-200 bg-green-50 text-green-700"
      : "border-red-200 bg-red-50 text-red-700";

  return (
    <div className={`rounded-md border px-3 py-2 text-sm ${variantClassName}`}>{message}</div>
  );
}
