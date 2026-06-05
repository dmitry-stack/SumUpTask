export const renderPrice = (level: string) => {
  switch (level) {
    case "PRICE_LEVEL_INEXPENSIVE":
      return (
        <span className="text-emerald-600 font-bold tracking-widest">$</span>
      );
    case "PRICE_LEVEL_MODERATE":
      return (
        <span className="text-emerald-600 font-bold tracking-widest">$$</span>
      );
    case "PRICE_LEVEL_EXPENSIVE":
      return (
        <span className="text-emerald-600 font-bold tracking-widest">$$$</span>
      );
    case "PRICE_LEVEL_VERY_EXPENSIVE":
      return (
        <span className="text-emerald-600 font-bold tracking-widest">$$$$</span>
      );
    default:
      return (
        <span className="text-gray-400 text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">
          N/A
        </span>
      );
  }
};
