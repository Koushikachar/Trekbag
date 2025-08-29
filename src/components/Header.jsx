import Logo from "./Logo";
import Counter from "./Counter";

import { useItemStore } from "../Stores/itemStores";

export default function Header() {
  const items = useItemStore((state) => state.items);

  return (
    <header>
      <Logo />
      <Counter
        numberOfItemsPacked={items.filter((item) => item.packed).length}
        TotalNumberOfItems={items.length}
      />
    </header>
  );
}
