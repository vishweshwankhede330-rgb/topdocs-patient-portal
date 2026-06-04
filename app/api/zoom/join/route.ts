import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { findLocalZoomMeeting } from "@/lib/zoom/local-store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const appointmentId = searchParams.get("appointmentId");
  const meetingId = searchParams.get("meetingId");

  if (!appointmentId && !meetingId) {
    return NextResponse.json({ error: "Appointment reference is required." }, { status: 400 });
  }

  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    const localMeeting = await findLocalZoomMeeting({ appointmentId, meetingId });

    if (localMeeting?.joinUrl) {
      return NextResponse.json({
        joinUrl: localMeeting.joinUrl,
        scheduledTime: localMeeting.scheduledTime,
        status: "scheduled"
      });
    }

    return NextResponse.json({ error: "Meeting details are not available yet." }, { status: 404 });
  }

  const query = supabase.from("zoom_meetings").select("zoom_join_url, slot_date, slot_time").limit(1);
  const { data, error } = appointmentId
    ? await query.eq("id", appointmentId).single()
    : await query.eq("zoom_meeting_id", meetingId).single();

  if (error || !data?.zoom_join_url) {
    const localMeeting = await findLocalZoomMeeting({ appointmentId, meetingId });

    if (localMeeting?.joinUrl) {
      return NextResponse.json({
        joinUrl: localMeeting.joinUrl,
        scheduledTime: localMeeting.scheduledTime,
        status: "scheduled"
      });
    }

    console.error("Zoom join URL lookup failed", error);
    return NextResponse.json({ error: "Meeting details are not available yet." }, { status: 404 });
  }

  return NextResponse.json({
    joinUrl: data.zoom_join_url,
    scheduledTime: null,
    status: "scheduled"
  });
}
