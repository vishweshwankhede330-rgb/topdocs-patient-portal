const zoomApiBaseUrl = "https://api.zoom.us/v2";
const zoomTokenUrl = "https://zoom.us/oauth/token";
const consultationTimezone = "Asia/Kolkata";

type ZoomTokenResponse = {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  error?: string;
  reason?: string;
};

type ZoomMeetingResponse = {
  id: number;
  join_url: string;
  start_url: string;
  password?: string;
  start_time: string;
};

export type CreatedZoomMeeting = {
  meetingId: string;
  joinUrl: string;
  startUrl: string;
  password: string | null;
  scheduledTime: string;
};

function getZoomEnv() {
  const accountId = process.env.ZOOM_ACCOUNT_ID;
  const clientId = process.env.ZOOM_CLIENT_ID;
  const clientSecret = process.env.ZOOM_CLIENT_SECRET;
  const hostUserId = process.env.ZOOM_HOST_USER_ID ?? "me";

  if (!accountId || !clientId || !clientSecret) {
    throw new Error("Zoom Server-to-Server OAuth credentials are not configured.");
  }

  return { accountId, clientId, clientSecret, hostUserId };
}

function getZoomBasicAuth(clientId: string, clientSecret: string) {
  return Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
}

export async function getZoomAccessToken() {
  const { accountId, clientId, clientSecret } = getZoomEnv();
  const response = await fetch(`${zoomTokenUrl}?grant_type=account_credentials&account_id=${accountId}`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${getZoomBasicAuth(clientId, clientSecret)}`
    },
    cache: "no-store"
  });

  const data = (await response.json()) as ZoomTokenResponse;

  if (!response.ok || !data.access_token) {
    throw new Error(data.reason || data.error || "Unable to generate Zoom access token.");
  }

  return data.access_token;
}

export function getConsultationStartTime(dateId: string, timeSlot: string) {
  const match = timeSlot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateId) || !match) {
    throw new Error("Invalid consultation date or time slot.");
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();

  if (hours === 12) hours = 0;
  if (meridiem === "PM") hours += 12;

  const paddedHours = String(hours).padStart(2, "0");
  const paddedMinutes = String(minutes).padStart(2, "0");

  return `${dateId}T${paddedHours}:${paddedMinutes}:00`;
}

export async function createZoomMeeting({
  dateId,
  timeSlot,
  patientName
}: {
  dateId: string;
  timeSlot: string;
  patientName: string;
}): Promise<CreatedZoomMeeting> {
  const { hostUserId } = getZoomEnv();
  const accessToken = await getZoomAccessToken();
  const startTime = getConsultationStartTime(dateId, timeSlot);

  const response = await fetch(`${zoomApiBaseUrl}/users/${encodeURIComponent(hostUserId)}/meetings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      topic: `Top Docs Consultation - ${patientName}`,
      type: 2,
      start_time: startTime,
      duration: 60,
      timezone: consultationTimezone,
      agenda: "Top Docs patient video consultation",
      settings: {
        waiting_room: true,
        join_before_host: false,
        approval_type: 2,
        audio: "both",
        auto_recording: "none"
      }
    }),
    cache: "no-store"
  });

  const data = (await response.json()) as Partial<ZoomMeetingResponse> & { message?: string; reason?: string };

  if (!response.ok || !data.id || !data.join_url || !data.start_url || !data.start_time) {
    throw new Error(data.message || data.reason || "Unable to create Zoom meeting.");
  }

  return {
    meetingId: String(data.id),
    joinUrl: data.join_url,
    startUrl: data.start_url,
    password: data.password ?? null,
    scheduledTime: data.start_time
  };
}
