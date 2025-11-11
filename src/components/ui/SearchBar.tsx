import { Input } from "./input";
import { Label } from "./label";

interface ISearchBarProps {
  value: string;
  onChange: (value: string) => void;
}
export function SearchBar({ value, onChange }: ISearchBarProps) {
  return (
    <div>
      <div>
        <Label htmlFor="search">Search Products</Label>
        <Input id="search" type="text" value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
    </div>
  )
}