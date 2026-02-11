"use client"; // just for quick demonstration

import { FC, useEffect } from "react";
import { LATEST_HARDCORE_EVENTS } from "../common/constants";
import Link from "next/link";

const EventsPage: FC = () => {
  return (
    <>
      <div className="flex flex-col gap-12">
        {LATEST_HARDCORE_EVENTS.map(item => {
          const { id, name } = item || {};
          return (
            <Link className="block" key={id} href={`/events/${id}`}>
              ID: {id}, name: {name}
            </Link>
          );
        })}
      </div>
    </>
  );
};

export default EventsPage;
