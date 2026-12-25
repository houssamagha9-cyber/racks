import { useEffect, useState } from "react";
import { liveStatus, memphisNow, statusPhrase, type LiveStatus } from "@/lib/hours";

export function OpenMark({ hours, closed }: { hours: string; closed: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const tick = () => setOpen(liveStatus(hours, closed, memphisNow()).kind === "open");
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, [hours, closed]);
  if (!open) return null;
  return <span className="rounded-md border border-line px-2 py-1 text-xs tracking-wide text-brass">Open now</span>;
}

export function HoursNow({ hours, closed }: { hours: string; closed: boolean }) {
  const [status, setStatus] = useState<LiveStatus | null>(null);
  useEffect(() => {
    const tick = () => setStatus(liveStatus(hours, closed, memphisNow()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, [hours, closed]);
  const phrase = status ? statusPhrase(status) : null;
  if (!phrase) return null;
  if (status?.kind === "holiday") {
    return <p className="mt-3 text-sm text-brass">{phrase}. The hours printed here are the normal weekly hours.</p>;
  }
  return <p className="mt-3 text-sm text-brass">{phrase}. Memphis time, from the printed hours.</p>;
}
