"use client";

import { FC } from "react";
import { LATEST_HARDCORE_EVENTS } from "../common/constants";
import Link from "next/link";

const EventDetail: FC<{ id: string; name: string }> = ({ id, name }) => {
  return (
    <>
      <Link href="/events">go to list</Link>
      <div>
        {id} - {name}
      </div>
    </>
  );
};

export default EventDetail;
