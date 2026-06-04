import { NextResponse } from "next/server";
import { mockPatient } from "@/lib/constants/portal";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createZoomMeeting } from "@/lib/zoom/meetings";

const demoEnquiryId = 1001;

type CreateMeetingRequest = {
  dateId?: string;
  dateLabel?: string;
  timeSlot?: string;
  patientId?: string;
  doctorId?: string;
  consultationId?: string;
  patientName?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateMeetingRequest;
    const dateId = body.dateId;
    const dateLabel = body.dateLabel;
    const timeSlot = body.timeSlot;
    const patientName = body.patientName ?? "Vishwesh Wankhede";

    if (!dateId || !dateLabel || !timeSlot) {
      return NextResponse.json({ error: "Please select a valid consultation date and time." }, { status: 400 });
    }

    const supabase = createSupabaseAdminClient();

    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase service credentials are not configured. Please add Supabase credentials and retry." },
        { status: 500 }
      );
    }

    const meeting = await createZoomMeeting({ dateId, timeSlot, patientName });
    const rowId = Date.now();

    await supabase.from("patients").upsert(
      {
        id: demoEnquiryId,
        enquiry_id: demoEnquiryId,
        full_name: patientName,
        email: mockPatient.email,
        phone: mockPatient.mobileNumber
      },
      { onConflict: "id" }
    );

    await supabase.from("consultations").upsert(
      {
        id: demoEnquiryId,
        enquiry_id: demoEnquiryId,
        doctor_name: "Dr. Kirti Sinha",
        specialty: "Obstetrics & Gynaecology",
        slot_date: dateLabel,
        slot_time: timeSlot,
        status: "scheduled"
      },
      { onConflict: "id" }
    );

    const { data, error } = await supabase
      .from("zoom_meetings")
      .insert({
        id: rowId,
        enquiry_id: demoEnquiryId,
        zoom_meeting_id: meeting.meetingId,
        zoom_join_url: meeting.joinUrl,
        zoom_start_url: meeting.startUrl,
        zoom_password: meeting.password ?? "",
        slot_date: dateLabel,
        slot_time: timeSlot
      })
      .select("id, zoom_meeting_id, slot_date, slot_time")
      .single();

    if (error) {
      console.error("Supabase Zoom meeting save failed", error);
      return NextResponse.json(
        { error: "Zoom meeting was created, but saving meeting details to Supabase failed. Please retry." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      appointmentId: data.id,
      meetingId: data.zoom_meeting_id,
      scheduledTime: meeting.scheduledTime,
      date: data.slot_date,
      time: data.slot_time
    });
  } catch (error) {
    console.error("Zoom meeting creation failed", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create Zoom meeting. Please retry." },
      { status: 500 }
    );
  }
}
