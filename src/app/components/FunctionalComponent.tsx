"use client";

import { FC, useEffect, useMemo, useState } from "react";
import { HARDCORE_EVENTS } from "../common/constants";

const FunctionalComponent: FC = () => {
  const [searchValue, setSearchValue] = useState("");
  const [filterList, setFilterList] = useState<string[]>(HARDCORE_EVENTS || []);

  console.log(searchValue);

  const handleChange = (event: any) => {
    const newValue = event.target.value;
    setSearchValue(newValue);
  };

  //   const filteredHardcoreEvents = useMemo(() => {
  //     return HARDCORE_EVENTS.filter(item => item.includes(searchValue));
  //   }, []);

  useEffect(() => {
    const filteredHardcoreEvents = HARDCORE_EVENTS.filter(item => item.includes(searchValue));
    setFilterList(filteredHardcoreEvents);
  }, [searchValue]);

  // should handle debounce if have more time and in sensitive case

  return (
    <div>
      <input className="text-white bg-red-500" value={searchValue} onChange={handleChange} />
      {(filterList || []).map(item => {
        return <div key={item}>{item}</div>;
      })}
    </div>
  );
};

export default FunctionalComponent;
