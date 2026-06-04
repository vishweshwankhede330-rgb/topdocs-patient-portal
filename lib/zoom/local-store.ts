import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { CreatedZoomMeeting } from "@/lib/zoom/meetings";

type StoredMeeting = CreatedZoomMeeting & {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  dateLabel: string;
  timeSlot: string;
  createdAt: string;
};

type StoreShape = {
  meetings: StoredMeeting[];
};

const storePath = join(process.cwd(), ".zoom-meetings-local.json");

async function readStore(): Promise<StoreShape> {
  try {
    return JSON.parse(await readFile(storePath, "utf8")) as StoreShape;
  } catch {
    return { meetings: [] };
  }
}

async function writeStore(store: StoreShape) {
  await writeFile(storePath, JSON.stringify(store, null, 2), "utf8");
}

export async function saveLocalZoomMeeting(meeting: StoredMeeting) {
  const store = await readStore();
  const meetings = store.meetings.filter(
    (item) => item.appointmentId !== meeting.appointmentId && item.meetingId !== meeting.meetingId
  );

  meetings.unshift(meeting);
  await writeStore({ meetings });
}

export async function findLocalZoomMeeting({ appointmentId, meetingId }: { appointmentId?: string | null; meetingId?: string | null }) {
  const store = await readStore();

  return store.meetings.find((meeting) => {
    if (appointmentId && meeting.appointmentId === appointmentId) return true;
    if (meetingId && meeting.meetingId === meetingId) return true;
    return false;
  });
}
