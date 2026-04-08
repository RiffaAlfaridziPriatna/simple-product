import { Input } from "@/presentation/components/atoms/input";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: Props) {
  return (
    <Input
      label="Search product"
      placeholder="Type product title..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
