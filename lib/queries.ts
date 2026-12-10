import sql from "./db";

export interface LeadListItem {
  id: string;
  whatsapp_number: string;
  contact_name: string | null;
  status: string;
  move_type: string | null;
  origin: string | null;
  destination: string | null;
  escalated: boolean;
  human_takeover: boolean;
  created_at: string;
  source: string | null;
  contact_id: string | null;
  contact_display_name: string | null;
  contact_phone_e164: string | null;
  contact_enquiry_count: number;
  opted_out: boolean;
  closed_at: string | null;
  closed_reason: string | null;
  contact_instagram_username: string | null;
  last_direction: "inbound" | "outbound" | null;
  last_message_at: string | null;
}

export async function getLeads(): Promise<LeadListItem[]> {
  return sql<LeadListItem[]>`
    SELECT l.id, l.whatsapp_number, l.contact_name, l.status, l.move_type, l.origin,
           l.destination, l.escalated, l.human_takeover, l.created_at, l.source, l.contact_id,
           c.display_name AS contact_display_name, c.phone_e164 AS contact_phone_e164,
           c.instagram_username AS contact_instagram_username,
           (SELECT count(*)::int FROM leads l2 WHERE l2.contact_id IS NOT NULL AND l2.contact_id = l.contact_id) AS contact_enquiry_count,
           l.closed_at, l.closed_reason,
           COALESCE((SELECT cs.status = 'withdrawn' FROM consents cs WHERE cs.contact_id = l.contact_id AND cs.channel = CASE WHEN l.source = 'instagram' THEN 'instagram' ELSE 'whatsapp' END AND cs.scope = 'follow_up' AND cs.status IN ('granted', 'withdrawn') ORDER BY cs.captured_at DESC, cs.created_at DESC LIMIT 1), false) AS opted_out,
           lm.last_direction, lm.last_message_at
    FROM leads l
    LEFT JOIN contacts c ON c.id = l.contact_id
    LEFT JOIN LATERAL (
      SELECT m.direction AS last_direction, m.created_at AS last_message_at
      FROM messages m
      WHERE m.lead_id = l.id
      ORDER BY m.created_at DESC
      LIMIT 1
    ) lm ON true
    ORDER BY COALESCE(lm.last_message_at, l.created_at) DESC
    LIMIT 500
  `;
}

export interface LeadDetail {
  id: string;
  whatsapp_number: string;
  contact_name: string | null;
  status: string;
  move_type: string | null;
  origin: string | null;
  destination: string | null;
  urgency: string | null;
  has_special_items: boolean;
  special_items: string | null;
  estimated_volume: string | null;
  requires_packing: boolean;
  escalated: boolean;
  escalated_at: string | null;
  human_takeover: boolean;
  raw_enquiry_text: string | null;
  created_at: string;
  updated_at: string;
  source: string | null;
  contact_id: string | null;
  closed_at: string | null;
  closed_reason: string | null;
}

export async function getLeadById(id: string): Promise<LeadDetail | undefined> {
  const result = await sql<LeadDetail[]>`SELECT * FROM leads WHERE id = ${id}`;
  return result[0];
}

export interface MediaCaptureItem {
  id: string;
  wamid: string;
  media_type: string;
  storage_path: string | null;
  asset_type: string | null;
  suggested_room_label: string | null;
  room_key: string | null;
  room_qualifier: string | null;
  items: string;
  total_estimated_cubic_feet: number;
  total_estimated_weight_kg: number;
  packing_complexity: string | null;
  special_handling_notes: string;
  confidence: string | null;
  created_at: string;
}

export async function getMediaCapturesForLead(leadId: string): Promise<MediaCaptureItem[]> {
  return sql<MediaCaptureItem[]>`
    SELECT id, wamid, media_type, storage_path, asset_type, suggested_room_label,
           room_key, room_qualifier, items, total_estimated_cubic_feet, total_estimated_weight_kg,
           packing_complexity, special_handling_notes, confidence, created_at
    FROM media_captures
    WHERE lead_id = ${leadId}
    ORDER BY created_at ASC
  `;
}

export interface MessageItem {
  id: string;
  lead_id: string;
  wamid: string | null;
  direction: "inbound" | "outbound";
  sender_type: "customer" | "ai" | "system" | "human";
  message_type: "text" | "image" | "video" | "interactive" | "list" | "button";
  body: string | null;
  media_capture_id: string | null;
  channel: string;
  created_at: string;
}

export async function getMessagesForLead(leadId: string): Promise<MessageItem[]> {
  return sql<MessageItem[]>`
    SELECT id, lead_id, wamid, direction, sender_type, message_type, body,
           media_capture_id, channel, created_at
    FROM messages
    WHERE lead_id = ${leadId}
    ORDER BY created_at ASC
  `;
}

export interface EnquirySummary {
  id: string;
  status: string;
  source: string | null;
  move_type: string | null;
  origin: string | null;
  destination: string | null;
  created_at: string;
  updated_at: string;
}

export async function getEnquiriesForContact(contactId: string): Promise<EnquirySummary[]> {
  return sql<EnquirySummary[]>`
    SELECT id, status, source, move_type, origin, destination, created_at, updated_at
    FROM leads
    WHERE contact_id = ${contactId}
    ORDER BY created_at DESC
  `;
}

export interface ContactInfo {
  id: string;
  phone_e164: string | null;
  display_name: string | null;
  instagram_username: string | null;
}

export async function getContactById(id: string): Promise<ContactInfo | undefined> {
  const result = await sql<ContactInfo[]>`SELECT id, phone_e164, display_name, instagram_username FROM contacts WHERE id = ${id}`;
  return result[0];
}

export interface TouchpointItem {
  id: string;
  source: string;
  external_ref: string | null;
  received_at: string;
}

export async function getTouchpointsForLead(leadId: string): Promise<TouchpointItem[]> {
  return sql<TouchpointItem[]>`
    SELECT id, source, external_ref, received_at
    FROM touchpoints
    WHERE lead_id = ${leadId}
    ORDER BY received_at ASC
  `;
}

export interface AdminAlertRow {
  id: string;
  event_type: string;
  channel: string;
  status: string;
  detail: string | null;
  created_at: string | Date;
}

export async function getAdminAlertsForLead(leadId: string): Promise<AdminAlertRow[]> {
  try {
    return await sql<AdminAlertRow[]>`
      SELECT id, event_type, channel, status, detail, created_at
      FROM admin_notifications
      WHERE lead_id = ${leadId}
      ORDER BY created_at DESC
      LIMIT 20
    `;
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && error.code === "42P01") {
      return [];
    }
    throw error;
  }
}

export interface SurveyRow {
  id: string;
  lead_id: string;
  survey_starts_at: string | Date;
  survey_ends_at: string | Date | null;
  calendar_status: string | null;
  calendar_event_link: string | null;
  source: string | null;
  contact_name: string | null;
  origin: string | null;
  destination: string | null;
  move_type: string | null;
  estimated_volume: string | null;
  whatsapp_number: string;
  contact_display_name: string | null;
  contact_instagram_username: string | null;
  contact_phone_e164: string | null;
}

export async function getUpcomingSurveys(): Promise<SurveyRow[]> {
  try {
    return await sql<SurveyRow[]>`
      SELECT * FROM (
        SELECT DISTINCT ON (bo.lead_id)
          bo.id, bo.lead_id, bo.survey_starts_at, bo.survey_ends_at,
          bo.calendar_status, bo.calendar_event_link,
          l.source, l.contact_name, l.origin, l.destination, l.move_type, l.estimated_volume,
          l.whatsapp_number,
          c.display_name AS contact_display_name,
          c.instagram_username AS contact_instagram_username,
          c.phone_e164 AS contact_phone_e164
        FROM booking_offers bo
        JOIN leads l ON l.id = bo.lead_id
        LEFT JOIN contacts c ON c.id = l.contact_id
        WHERE bo.survey_starts_at IS NOT NULL AND bo.superseded_at IS NULL AND bo.calendar_status IS DISTINCT FROM 'cancelled'
        ORDER BY bo.lead_id, bo.survey_starts_at DESC
      ) s
      WHERE s.survey_starts_at >= now() - interval '1 day'
      ORDER BY s.survey_starts_at ASC
      LIMIT 100
    `;
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && (error.code === "42P01" || error.code === "42703")) {
      return [];
    }
    throw error;
  }
}

export async function getSurveyForLead(leadId: string): Promise<SurveyRow | undefined> {
  try {
    const result = await sql<SurveyRow[]>`
      SELECT DISTINCT ON (bo.lead_id)
        bo.id, bo.lead_id, bo.survey_starts_at, bo.survey_ends_at,
        bo.calendar_status, bo.calendar_event_link,
        l.source, l.contact_name, l.origin, l.destination, l.move_type, l.estimated_volume,
        l.whatsapp_number,
        c.display_name AS contact_display_name,
        c.instagram_username AS contact_instagram_username,
        c.phone_e164 AS contact_phone_e164
      FROM booking_offers bo
      JOIN leads l ON l.id = bo.lead_id
      LEFT JOIN contacts c ON c.id = l.contact_id
      WHERE bo.lead_id = ${leadId} AND bo.survey_starts_at IS NOT NULL AND bo.superseded_at IS NULL AND bo.calendar_status IS DISTINCT FROM 'cancelled'
      ORDER BY bo.lead_id, bo.survey_starts_at DESC
      LIMIT 1
    `;
    return result[0];
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && (error.code === "42P01" || error.code === "42703")) {
      return undefined;
    }
    throw error;
  }
}

export interface DeliveryFailure {
  wamid: string;
  code: string;
  title: string | null;
  detail: string | null;
  failedAt: string | null;
}

export async function getDeliveryFailuresForLead(leadId: string): Promise<DeliveryFailure[]> {
  try {
    return await sql<DeliveryFailure[]>`
      SELECT de.wamid, de.error_code AS code, de.error_title AS title, de.error_detail AS detail, de.failed_at AS "failedAt"
      FROM delivery_events de
      JOIN leads l ON l.id = ${leadId}
      JOIN contacts c ON c.id = l.contact_id
      WHERE c.phone_e164 IS NOT NULL
        AND regexp_replace(c.phone_e164, '\\D', '', 'g') = de.recipient
        AND coalesce(de.failed_at, de.created_at) >= now() - interval '14 days'
      ORDER BY coalesce(de.failed_at, de.created_at) DESC
      LIMIT 10
    `;
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && error.code === "42P01") {
      return [];
    }
    throw error;
  }
}
