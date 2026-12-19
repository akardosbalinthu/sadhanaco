
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "admin_notifications": {
                  Row: {
                    "created_at": string,"emailed_at": string | null,"id": string,"kind": string,"payload": NonNullable<Json>,"read_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"emailed_at"?: string | null,"id"?: string,"kind": string,"payload"?: NonNullable<Json>,"read_at"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"emailed_at"?: string | null,"id"?: string,"kind"?: string,"payload"?: NonNullable<Json>,"read_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"app_settings": {
                  Row: {
                    "application_retention_days": number,"belso_kor_priority_hours": number,"belso_kor_yearly_consultations": number,"billing_entity": NonNullable<Json>,"consultation_default_minutes": number,"consultation_meet_url": string | null,"event_member_quota_ratio": number,"free_messages_per_tier": NonNullable<Json>,"health_consent_version": string,"hike_guest_invites_per_member": number,"id": boolean,"invoice_provider": string,"kind_message_confirm_hours": number,"kind_message_max_attempts": number,"kind_message_min_huf": number,"last_friday_checkin_on": string | null,"last_monthly_reset_on": string | null,"oss_warning_huf": number,"participation_weights": NonNullable<Json>,"past_due_grace_days": number,"payment_hold_minutes": number,"phone_retention_days": number,"progression_points_required": NonNullable<Json>,"registration_open": boolean,"revenue_warning_ratio": number,"stage_completion_min_ratio": number,"superadmin_emails": (string)[],"terms_version": string,"trial_days": number,"updated_at": string,"xp_daily_cap": number,"xp_ranks": NonNullable<Json>,"xp_rules": NonNullable<Json>
                  }
                  ComputedFields: never
                  Insert: {
                    "application_retention_days"?: number,"belso_kor_priority_hours"?: number,"belso_kor_yearly_consultations"?: number,"billing_entity"?: NonNullable<Json>,"consultation_default_minutes"?: number,"consultation_meet_url"?: string | null,"event_member_quota_ratio"?: number,"free_messages_per_tier"?: NonNullable<Json>,"health_consent_version"?: string,"hike_guest_invites_per_member"?: number,"id"?: boolean,"invoice_provider"?: string,"kind_message_confirm_hours"?: number,"kind_message_max_attempts"?: number,"kind_message_min_huf"?: number,"last_friday_checkin_on"?: string | null,"last_monthly_reset_on"?: string | null,"oss_warning_huf"?: number,"participation_weights"?: NonNullable<Json>,"past_due_grace_days"?: number,"payment_hold_minutes"?: number,"phone_retention_days"?: number,"progression_points_required"?: NonNullable<Json>,"registration_open"?: boolean,"revenue_warning_ratio"?: number,"stage_completion_min_ratio"?: number,"superadmin_emails"?: (string)[],"terms_version"?: string,"trial_days"?: number,"updated_at"?: string,"xp_daily_cap"?: number,"xp_ranks"?: NonNullable<Json>,"xp_rules"?: NonNullable<Json>
                  }
                  Update: {
                    "application_retention_days"?: number,"belso_kor_priority_hours"?: number,"belso_kor_yearly_consultations"?: number,"billing_entity"?: NonNullable<Json>,"consultation_default_minutes"?: number,"consultation_meet_url"?: string | null,"event_member_quota_ratio"?: number,"free_messages_per_tier"?: NonNullable<Json>,"health_consent_version"?: string,"hike_guest_invites_per_member"?: number,"id"?: boolean,"invoice_provider"?: string,"kind_message_confirm_hours"?: number,"kind_message_max_attempts"?: number,"kind_message_min_huf"?: number,"last_friday_checkin_on"?: string | null,"last_monthly_reset_on"?: string | null,"oss_warning_huf"?: number,"participation_weights"?: NonNullable<Json>,"past_due_grace_days"?: number,"payment_hold_minutes"?: number,"phone_retention_days"?: number,"progression_points_required"?: NonNullable<Json>,"registration_open"?: boolean,"revenue_warning_ratio"?: number,"stage_completion_min_ratio"?: number,"superadmin_emails"?: (string)[],"terms_version"?: string,"trial_days"?: number,"updated_at"?: string,"xp_daily_cap"?: number,"xp_ranks"?: NonNullable<Json>,"xp_rules"?: NonNullable<Json>
                  }
                  Relationships: [
                    
                  ]
                },"applications": {
                  Row: {
                    "admin_note": string | null,"answers": Json | null,"created_at": string,"email": string,"full_name": string,"health_consent_at": string,"health_consent_version": string,"heard_from": string | null,"id": string,"invest_energy": string | null,"invest_money": string | null,"invest_time": string | null,"phone": string | null,"pillars": Json | null,"privacy_consent_at": string,"problem": string | null,"qualified": boolean | null,"questionnaire_version": number,"severity": number | null,"start_score": number | null,"start_when": Database["public"]['Enums']["application_start"] | null,"status": Database["public"]['Enums']["application_status"],"token": string,"urgency": number | null,"utm_source": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "admin_note"?: string | null,"answers"?: Json | null,"created_at"?: string,"email": string,"full_name": string,"health_consent_at": string,"health_consent_version": string,"heard_from"?: string | null,"id"?: string,"invest_energy"?: string | null,"invest_money"?: string | null,"invest_time"?: string | null,"phone"?: string | null,"pillars"?: Json | null,"privacy_consent_at": string,"problem"?: string | null,"qualified"?: never,"questionnaire_version"?: number,"severity"?: number | null,"start_score"?: number | null,"start_when"?: Database["public"]['Enums']["application_start"] | null,"status"?: Database["public"]['Enums']["application_status"],"token"?: string,"urgency"?: number | null,"utm_source"?: string | null
                  }
                  Update: {
                    "admin_note"?: string | null,"answers"?: Json | null,"created_at"?: string,"email"?: string,"full_name"?: string,"health_consent_at"?: string,"health_consent_version"?: string,"heard_from"?: string | null,"id"?: string,"invest_energy"?: string | null,"invest_money"?: string | null,"invest_time"?: string | null,"phone"?: string | null,"pillars"?: Json | null,"privacy_consent_at"?: string,"problem"?: string | null,"qualified"?: never,"questionnaire_version"?: number,"severity"?: number | null,"start_score"?: number | null,"start_when"?: Database["public"]['Enums']["application_start"] | null,"status"?: Database["public"]['Enums']["application_status"],"token"?: string,"urgency"?: number | null,"utm_source"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"blog_posts": {
                  Row: {
                    "body": string,"cover_alt": string | null,"cover_image_url": string | null,"created_at": string,"created_by": string | null,"excerpt": string | null,"id": string,"published_at": string | null,"slug": string,"status": string,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string,"cover_alt"?: string | null,"cover_image_url"?: string | null,"created_at"?: string,"created_by"?: string | null,"excerpt"?: string | null,"id"?: string,"published_at"?: string | null,"slug": string,"status"?: string,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "body"?: string,"cover_alt"?: string | null,"cover_image_url"?: string | null,"created_at"?: string,"created_by"?: string | null,"excerpt"?: string | null,"id"?: string,"published_at"?: string | null,"slug"?: string,"status"?: string,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"email_log": {
                  Row: {
                    "id": number,"resend_id": string | null,"category": string,"to_email": string,"subject": string,"sent_at": string,"failed": boolean,"error": string | null,"delivered_at": string | null,"delayed_at": string | null,"opened_at": string | null,"open_count": number,"clicked_at": string | null,"click_count": number,"bounced_at": string | null,"complained_at": string | null,"suppressed_at": string | null,"last_event_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: number,"resend_id"?: string | null,"category"?: string,"to_email": string,"subject"?: string,"sent_at"?: string,"failed"?: boolean,"error"?: string | null,"delivered_at"?: string | null,"delayed_at"?: string | null,"opened_at"?: string | null,"open_count"?: number,"clicked_at"?: string | null,"click_count"?: number,"bounced_at"?: string | null,"complained_at"?: string | null,"suppressed_at"?: string | null,"last_event_at"?: string | null
                  }
                  Update: {
                    "id"?: number,"resend_id"?: string | null,"category"?: string,"to_email"?: string,"subject"?: string,"sent_at"?: string,"failed"?: boolean,"error"?: string | null,"delivered_at"?: string | null,"delayed_at"?: string | null,"opened_at"?: string | null,"open_count"?: number,"clicked_at"?: string | null,"click_count"?: number,"bounced_at"?: string | null,"complained_at"?: string | null,"suppressed_at"?: string | null,"last_event_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"email_log_events": {
                  Row: {
                    "id": number,"log_id": number,"type": string,"at": string,"link": string | null,"detail": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: number,"log_id": number,"type": string,"at": string,"link"?: string | null,"detail"?: string | null
                  }
                  Update: {
                    "id"?: number,"log_id"?: number,"type"?: string,"at"?: string,"link"?: string | null,"detail"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"resend_webhook_events": {
                  Row: {
                    "event_id": string,"received_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "event_id": string,"received_at"?: string
                  }
                  Update: {
                    "event_id"?: string,"received_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"site_views": {
                  Row: {
                    "id": string,"at": string,"visitor": string,"session": string,"is_entry": boolean,"path": string,"title": string | null,"ref_host": string | null,"ref_path": string | null,"utm_source": string | null,"utm_medium": string | null,"utm_campaign": string | null,"country": string | null,"device": string | null,"browser": string | null,"os": string | null,"duration_ms": number,"scroll_pct": number
                  }
                  ComputedFields: never
                  Insert: {
                    "id": string,"at"?: string,"visitor": string,"session": string,"is_entry"?: boolean,"path": string,"title"?: string | null,"ref_host"?: string | null,"ref_path"?: string | null,"utm_source"?: string | null,"utm_medium"?: string | null,"utm_campaign"?: string | null,"country"?: string | null,"device"?: string | null,"browser"?: string | null,"os"?: string | null,"duration_ms"?: number,"scroll_pct"?: number
                  }
                  Update: {
                    "id"?: string,"at"?: string,"visitor"?: string,"session"?: string,"is_entry"?: boolean,"path"?: string,"title"?: string | null,"ref_host"?: string | null,"ref_path"?: string | null,"utm_source"?: string | null,"utm_medium"?: string | null,"utm_campaign"?: string | null,"country"?: string | null,"device"?: string | null,"browser"?: string | null,"os"?: string | null,"duration_ms"?: number,"scroll_pct"?: number
                  }
                  Relationships: [
                    
                  ]
                },"site_events": {
                  Row: {
                    "id": number,"at": string,"visitor": string,"session": string | null,"path": string,"name": string,"label": string | null,"value": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: number,"at"?: string,"visitor": string,"session"?: string | null,"path": string,"name": string,"label"?: string | null,"value"?: number | null
                  }
                  Update: {
                    "id"?: number,"at"?: string,"visitor"?: string,"session"?: string | null,"path"?: string,"name"?: string,"label"?: string | null,"value"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"intro_sends": {
                  Row: {
                    "bounced_at": string | null,"click_count": number,"clicked_at": string | null,"complained_at": string | null,"delivered_at": string | null,"id": number,"open_count": number,"opened_at": string | null,"resend_id": string | null,"sent_at": string,"skool_clicked_at": string | null,"step": number,"subscriber_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "bounced_at"?: string | null,"click_count"?: number,"clicked_at"?: string | null,"complained_at"?: string | null,"delivered_at"?: string | null,"id"?: number,"open_count"?: number,"opened_at"?: string | null,"resend_id"?: string | null,"sent_at"?: string,"skool_clicked_at"?: string | null,"step": number,"subscriber_id"?: string | null
                  }
                  Update: {
                    "bounced_at"?: string | null,"click_count"?: number,"clicked_at"?: string | null,"complained_at"?: string | null,"delivered_at"?: string | null,"id"?: number,"open_count"?: number,"opened_at"?: string | null,"resend_id"?: string | null,"sent_at"?: string,"skool_clicked_at"?: string | null,"step"?: number,"subscriber_id"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"intro_daily_stats": {
                  Row: {
                    "confirmations": number,"day": string,"signups": number,"source": string,"unsubscribes": number
                  }
                  ComputedFields: never
                  Insert: {
                    "confirmations"?: number,"day": string,"signups"?: number,"source"?: string,"unsubscribes"?: number
                  }
                  Update: {
                    "confirmations"?: number,"day"?: string,"signups"?: number,"source"?: string,"unsubscribes"?: number
                  }
                  Relationships: [
                    
                  ]
                },"intro_subscribers": {
                  Row: {
                    "confirm_reminders": number,"intro_requested": boolean,"sos_version": number,"status": string,"inactive_at": string | null,"last_engaged_at": string | null,"last_reminder_at": string | null,"confirm_sent_at": string | null,"confirm_token": string,"confirmed_at": string | null,"created_at": string,"email": string,"first_name": string,"id": string,"last_sent_at": string | null,"marketing_consent_at": string | null,"marketing_consent_source": string | null,"legacy_followup_at": string | null,"send_failures": number,"next_send_at": string | null,"next_step": number | null,"privacy_consent_at": string,"source": string | null,"time_zone": string | null,"unsubscribe_token": string,"unsubscribed_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "confirm_reminders"?: number,"intro_requested"?: boolean,"sos_version"?: number,"status"?: string,"inactive_at"?: string | null,"last_engaged_at"?: string | null,"last_reminder_at"?: string | null,"confirm_sent_at"?: string | null,"confirm_token"?: string,"confirmed_at"?: string | null,"created_at"?: string,"email"?: string,"first_name"?: string,"id"?: string,"last_sent_at"?: string | null,"marketing_consent_at"?: string | null,"marketing_consent_source"?: string | null,"legacy_followup_at"?: string | null,"send_failures"?: number,"next_send_at"?: string | null,"next_step"?: number | null,"privacy_consent_at"?: string,"source"?: string | null,"time_zone"?: string | null,"unsubscribe_token"?: string,"unsubscribed_at"?: string | null
                  }
                  Update: {
                    "confirm_reminders"?: number,"intro_requested"?: boolean,"sos_version"?: number,"status"?: string,"inactive_at"?: string | null,"last_engaged_at"?: string | null,"last_reminder_at"?: string | null,"confirm_sent_at"?: string | null,"confirm_token"?: string,"confirmed_at"?: string | null,"created_at"?: string,"email"?: string,"first_name"?: string,"id"?: string,"last_sent_at"?: string | null,"marketing_consent_at"?: string | null,"marketing_consent_source"?: string | null,"legacy_followup_at"?: string | null,"send_failures"?: number,"next_send_at"?: string | null,"next_step"?: number | null,"privacy_consent_at"?: string,"source"?: string | null,"time_zone"?: string | null,"unsubscribe_token"?: string,"unsubscribed_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"followup_letters": {
                  Row: {
                    "id": string,"subject": string,"body": string,"button_label": string | null,"button_href": string | null,"only_finished": boolean,"tag": string | null,"created_by": string | null,"created_at": string,"updated_at": string,"sending_at": string | null,"sent_at": string | null,"recipients": number,"sent_count": number,"failed_count": number
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"subject": string,"body": string,"button_label"?: string | null,"button_href"?: string | null,"only_finished"?: boolean,"tag"?: string | null,"created_by"?: string | null,"created_at"?: string,"updated_at"?: string,"sending_at"?: string | null,"sent_at"?: string | null,"recipients"?: number,"sent_count"?: number,"failed_count"?: number
                  }
                  Update: {
                    "id"?: string,"subject"?: string,"body"?: string,"button_label"?: string | null,"button_href"?: string | null,"only_finished"?: boolean,"tag"?: string | null,"created_by"?: string | null,"created_at"?: string,"updated_at"?: string,"sending_at"?: string | null,"sent_at"?: string | null,"recipients"?: number,"sent_count"?: number,"failed_count"?: number
                  }
                  Relationships: [
                    
                  ]
                },"event_feedback": {
                  Row: {
                    "id": string,"registration_id": string | null,"event_id": string | null,"event_kind": string,"overall": number,"practice": number,"recommend": number,"liked": string | null,"improve": string | null,"testimonial": string,"testimonial_at": string | null,"display_name": string | null,"created_at": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"registration_id"?: string | null,"event_id"?: string | null,"event_kind": string,"overall": number,"practice": number,"recommend": number,"liked"?: string | null,"improve"?: string | null,"testimonial"?: string,"testimonial_at"?: string | null,"display_name"?: string | null,"created_at"?: string,"updated_at"?: string
                  }
                  Update: {
                    "id"?: string,"registration_id"?: string | null,"event_id"?: string | null,"event_kind"?: string,"overall"?: number,"practice"?: number,"recommend"?: number,"liked"?: string | null,"improve"?: string | null,"testimonial"?: string,"testimonial_at"?: string | null,"display_name"?: string | null,"created_at"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "event_feedback_event_id_fkey"
      columns: ["event_id"]
isOneToOne: false
      referencedRelation: "events"
      referencedColumns: ["id"]
    }
                  ]
                },"followup_sends": {
                  Row: {
                    "letter_id": string,"subscriber_id": string,"claimed_at": string,"sent_at": string | null,"resend_id": string | null,"failed": boolean
                  }
                  ComputedFields: never
                  Insert: {
                    "letter_id": string,"subscriber_id": string,"claimed_at"?: string,"sent_at"?: string | null,"resend_id"?: string | null,"failed"?: boolean
                  }
                  Update: {
                    "letter_id"?: string,"subscriber_id"?: string,"claimed_at"?: string,"sent_at"?: string | null,"resend_id"?: string | null,"failed"?: boolean
                  }
                  Relationships: [
                    
                  ]
                },"asana_plan_requests": {
                  Row: {
                    "created_at": string,"email": string,"first_name": string,"id": string,"intro_requested": boolean,"last_requested_at": string,"plan_code": string,"privacy_consent_at": string,"request_count": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"email": string,"first_name": string,"id"?: string,"intro_requested"?: boolean,"last_requested_at"?: string,"plan_code": string,"privacy_consent_at": string,"request_count"?: number
                  }
                  Update: {
                    "created_at"?: string,"email"?: string,"first_name"?: string,"id"?: string,"intro_requested"?: boolean,"last_requested_at"?: string,"plan_code"?: string,"privacy_consent_at"?: string,"request_count"?: number
                  }
                  Relationships: [
                    
                  ]
                },"compass_requests": {
                  Row: {
                    "created_at": string,"email": string,"first_name": string,"id": string,"intro_requested": boolean,"last_requested_at": string,"privacy_consent_at": string,"remind_at": string | null,"remind_code": string | null,"reminder_sent_at": string | null,"request_count": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"email": string,"first_name": string,"id"?: string,"intro_requested"?: boolean,"last_requested_at"?: string,"privacy_consent_at": string,"remind_at"?: string | null,"remind_code"?: string | null,"reminder_sent_at"?: string | null,"request_count"?: number
                  }
                  Update: {
                    "created_at"?: string,"email"?: string,"first_name"?: string,"id"?: string,"intro_requested"?: boolean,"last_requested_at"?: string,"privacy_consent_at"?: string,"remind_at"?: string | null,"remind_code"?: string | null,"reminder_sent_at"?: string | null,"request_count"?: number
                  }
                  Relationships: [
                    
                  ]
                },"business_inquiries": {
                  Row: {
                    "admin_note": string | null,"budget": string | null,"company_name": string,"company_size": number,"contact_name": string,"contact_role": string | null,"created_at": string,"email": string,"formats": (string)[],"goal": string,"hq_city": string,"id": string,"locations": (string)[],"participants": number | null,"phone": string | null,"privacy_consent_at": string,"status": Database["public"]['Enums']["business_inquiry_status"],"timing": string
                  }
                  ComputedFields: never
                  Insert: {
                    "admin_note"?: string | null,"budget"?: string | null,"company_name": string,"company_size": number,"contact_name": string,"contact_role"?: string | null,"created_at"?: string,"email": string,"formats": (string)[],"goal": string,"hq_city": string,"id"?: string,"locations": (string)[],"participants"?: number | null,"phone"?: string | null,"privacy_consent_at": string,"status"?: Database["public"]['Enums']["business_inquiry_status"],"timing": string
                  }
                  Update: {
                    "admin_note"?: string | null,"budget"?: string | null,"company_name"?: string,"company_size"?: number,"contact_name"?: string,"contact_role"?: string | null,"created_at"?: string,"email"?: string,"formats"?: (string)[],"goal"?: string,"hq_city"?: string,"id"?: string,"locations"?: (string)[],"participants"?: number | null,"phone"?: string | null,"privacy_consent_at"?: string,"status"?: Database["public"]['Enums']["business_inquiry_status"],"timing"?: string
                  }
                  Relationships: [
                    
                  ]
                },"comments": {
                  Row: {
                    "author_id": string | null,"body": string,"created_at": string,"edited_at": string | null,"id": string,"is_hidden": boolean,"post_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "author_id"?: string | null,"body": string,"created_at"?: string,"edited_at"?: string | null,"id"?: string,"is_hidden"?: boolean,"post_id": string
                  }
                  Update: {
                    "author_id"?: string | null,"body"?: string,"created_at"?: string,"edited_at"?: string | null,"id"?: string,"is_hidden"?: boolean,"post_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "comments_author_id_fkey"
      columns: ["author_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "comments_post_id_fkey"
      columns: ["post_id"]
isOneToOne: false
      referencedRelation: "post_feed"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "comments_post_id_fkey"
      columns: ["post_id"]
isOneToOne: false
      referencedRelation: "posts"
      referencedColumns: ["id"]
    }
                  ]
                },"compass_questions": {
                  Row: {
                    "id": number,"options": NonNullable<Json>,"position": number,"prompt": string,"weight": number
                  }
                  ComputedFields: never
                  Insert: {
                    "id": number,"options": NonNullable<Json>,"position": number,"prompt": string,"weight"?: number
                  }
                  Update: {
                    "id"?: number,"options"?: NonNullable<Json>,"position"?: number,"prompt"?: string,"weight"?: number
                  }
                  Relationships: [
                    
                  ]
                },"consultation_slots": {
                  Row: {
                    "application_id": string | null,"booked_at": string | null,"created_at": string,"duration_minutes": number,"id": string,"meet_url": string | null,"starts_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "application_id"?: string | null,"booked_at"?: string | null,"created_at"?: string,"duration_minutes"?: number,"id"?: string,"meet_url"?: string | null,"starts_at": string
                  }
                  Update: {
                    "application_id"?: string | null,"booked_at"?: string | null,"created_at"?: string,"duration_minutes"?: number,"id"?: string,"meet_url"?: string | null,"starts_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "consultation_slots_application_id_fkey"
      columns: ["application_id"]
isOneToOne: true
      referencedRelation: "applications"
      referencedColumns: ["id"]
    }
                  ]
                },"consultations": {
                  Row: {
                    "created_at": string,"id": string,"invoice_id": string | null,"is_free": boolean,"note": string | null,"price_huf": number,"requested_for": string | null,"status": Database["public"]['Enums']["consultation_status"],"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"invoice_id"?: string | null,"is_free": boolean,"note"?: string | null,"price_huf"?: number,"requested_for"?: string | null,"status"?: Database["public"]['Enums']["consultation_status"],"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"invoice_id"?: string | null,"is_free"?: boolean,"note"?: string | null,"price_huf"?: number,"requested_for"?: string | null,"status"?: Database["public"]['Enums']["consultation_status"],"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "consultations_invoice_id_fkey"
      columns: ["invoice_id"]
isOneToOne: false
      referencedRelation: "invoices"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "consultations_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"destination_options": {
                  Row: {
                    "created_at": string,"description": string | null,"id": string,"name": string,"poll_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"name": string,"poll_id": string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"name"?: string,"poll_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "destination_options_poll_id_fkey"
      columns: ["poll_id"]
isOneToOne: false
      referencedRelation: "destination_polls"
      referencedColumns: ["id"]
    }
                  ]
                },"destination_polls": {
                  Row: {
                    "announced_at": string | null,"closes_at": string,"created_at": string,"description": string | null,"event_id": string | null,"id": string,"month": string,"opens_at": string,"title": string,"winning_option_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "announced_at"?: string | null,"closes_at": string,"created_at"?: string,"description"?: string | null,"event_id"?: string | null,"id"?: string,"month": string,"opens_at"?: string,"title": string,"winning_option_id"?: string | null
                  }
                  Update: {
                    "announced_at"?: string | null,"closes_at"?: string,"created_at"?: string,"description"?: string | null,"event_id"?: string | null,"id"?: string,"month"?: string,"opens_at"?: string,"title"?: string,"winning_option_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "destination_polls_event_id_fkey"
      columns: ["event_id"]
isOneToOne: false
      referencedRelation: "events"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "destination_polls_winning_option_fkey"
      columns: ["winning_option_id"]
isOneToOne: false
      referencedRelation: "destination_options"
      referencedColumns: ["id"]
    }
                  ]
                },"destination_votes": {
                  Row: {
                    "created_at": string,"option_id": string,"poll_id": string,"updated_at": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"option_id": string,"poll_id": string,"updated_at"?: string,"user_id"?: string
                  }
                  Update: {
                    "created_at"?: string,"option_id"?: string,"poll_id"?: string,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "destination_votes_option_id_poll_id_fkey"
      columns: ["option_id","poll_id"]
isOneToOne: false
      referencedRelation: "destination_options"
      referencedColumns: ["id","poll_id"]
    },{
      foreignKeyName: "destination_votes_poll_id_fkey"
      columns: ["poll_id"]
isOneToOne: false
      referencedRelation: "destination_polls"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "destination_votes_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"event_invitations": {
                  Row: {
                    "accepted_at": string | null,"created_at": string,"event_id": string,"guest_email": string,"guest_name": string,"id": string,"invited_by": string | null,"registration_id": string | null,"status": string,"token": string
                  }
                  ComputedFields: never
                  Insert: {
                    "accepted_at"?: string | null,"created_at"?: string,"event_id": string,"guest_email": string,"guest_name": string,"id"?: string,"invited_by"?: string | null,"registration_id"?: string | null,"status"?: string,"token"?: string
                  }
                  Update: {
                    "accepted_at"?: string | null,"created_at"?: string,"event_id"?: string,"guest_email"?: string,"guest_name"?: string,"id"?: string,"invited_by"?: string | null,"registration_id"?: string | null,"status"?: string,"token"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "event_invitations_event_id_fkey"
      columns: ["event_id"]
isOneToOne: false
      referencedRelation: "events"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "event_invitations_invited_by_fkey"
      columns: ["invited_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "event_invitations_registration_id_fkey"
      columns: ["registration_id"]
isOneToOne: false
      referencedRelation: "event_registrations"
      referencedColumns: ["id"]
    }
                  ]
                },"event_live_links": {
                  Row: {
                    "event_id": string,"join_url": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "event_id": string,"join_url": string,"updated_at"?: string
                  }
                  Update: {
                    "event_id"?: string,"join_url"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "event_live_links_event_id_fkey"
      columns: ["event_id"]
isOneToOne: true
      referencedRelation: "events"
      referencedColumns: ["id"]
    }
                  ]
                },"event_registrations": {
                  Row: {
                    "attended_at": string | null,"reminder_sent_at": string | null,"thanks_sent_at": string | null,"marketing_opt_in": boolean,"cancelled_at": string | null,"companion_name": string | null,"confirmation_sent_at": string | null,"created_at": string,"details_purged_at": string | null,"event_id": string,"form_forwarded_at": string | null,"guest_email": string | null,"guest_first_name": string | null,"guest_name": string | null,"health_consent_at": string | null,"hold_expires_at": string | null,"id": string,"is_member_seat": boolean,"phone": string | null,"price_huf": number,"safety_note": string | null,"seats": number,"status": Database["public"]['Enums']["registration_status"],"tier_at_booking": Database["public"]['Enums']["membership_tier"] | null,"user_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "attended_at"?: string | null,"reminder_sent_at"?: string | null,"thanks_sent_at"?: string | null,"marketing_opt_in"?: boolean,"cancelled_at"?: string | null,"companion_name"?: string | null,"confirmation_sent_at"?: string | null,"created_at"?: string,"details_purged_at"?: string | null,"event_id": string,"form_forwarded_at"?: string | null,"guest_email"?: string | null,"guest_first_name"?: string | null,"guest_name"?: string | null,"health_consent_at"?: string | null,"hold_expires_at"?: string | null,"id"?: string,"is_member_seat": boolean,"phone"?: string | null,"price_huf"?: number,"safety_note"?: string | null,"seats"?: number,"status": Database["public"]['Enums']["registration_status"],"tier_at_booking"?: Database["public"]['Enums']["membership_tier"] | null,"user_id"?: string | null
                  }
                  Update: {
                    "attended_at"?: string | null,"reminder_sent_at"?: string | null,"thanks_sent_at"?: string | null,"marketing_opt_in"?: boolean,"cancelled_at"?: string | null,"companion_name"?: string | null,"confirmation_sent_at"?: string | null,"created_at"?: string,"details_purged_at"?: string | null,"event_id"?: string,"form_forwarded_at"?: string | null,"guest_email"?: string | null,"guest_first_name"?: string | null,"guest_name"?: string | null,"health_consent_at"?: string | null,"hold_expires_at"?: string | null,"id"?: string,"is_member_seat"?: boolean,"phone"?: string | null,"price_huf"?: number,"safety_note"?: string | null,"seats"?: number,"status"?: Database["public"]['Enums']["registration_status"],"tier_at_booking"?: Database["public"]['Enums']["membership_tier"] | null,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "event_registrations_event_id_fkey"
      columns: ["event_id"]
isOneToOne: false
      referencedRelation: "events"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "event_registrations_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"events": {
                  Row: {
                    "allowed_tiers": (Database["public"]['Enums']["membership_tier"])[],"announced_at": string | null,"belso_kor_priority": boolean,"cancelled_at": string | null,"capacity": number | null,"created_at": string,"description": string | null,"donation_based": boolean,"ends_at": string | null,"id": string,"is_online": boolean,"is_published": boolean,"kind": Database["public"]['Enums']["event_kind"],"location": string | null,"member_quota_ratio": number | null,"members_only": boolean,"price_belso_kor_huf": number,"price_external_huf": number | null,"price_tarsasagi_huf": number,"recording_bunny_id": string | null,"registration_closes_at": string | null,"registration_opens_at": string,"requires_retreat_unlock": boolean,"starts_at": string,"title": string,"waitlist_notified_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "allowed_tiers"?: (Database["public"]['Enums']["membership_tier"])[],"announced_at"?: string | null,"belso_kor_priority"?: boolean,"cancelled_at"?: string | null,"capacity"?: number | null,"created_at"?: string,"description"?: string | null,"donation_based"?: boolean,"ends_at"?: string | null,"id"?: string,"is_online"?: boolean,"is_published"?: boolean,"kind": Database["public"]['Enums']["event_kind"],"location"?: string | null,"member_quota_ratio"?: number | null,"members_only"?: boolean,"price_belso_kor_huf"?: number,"price_external_huf"?: number | null,"price_tarsasagi_huf"?: number,"recording_bunny_id"?: string | null,"registration_closes_at"?: string | null,"registration_opens_at": string,"requires_retreat_unlock"?: boolean,"starts_at": string,"title": string,"waitlist_notified_at"?: string | null
                  }
                  Update: {
                    "allowed_tiers"?: (Database["public"]['Enums']["membership_tier"])[],"announced_at"?: string | null,"belso_kor_priority"?: boolean,"cancelled_at"?: string | null,"capacity"?: number | null,"created_at"?: string,"description"?: string | null,"donation_based"?: boolean,"ends_at"?: string | null,"id"?: string,"is_online"?: boolean,"is_published"?: boolean,"kind"?: Database["public"]['Enums']["event_kind"],"location"?: string | null,"member_quota_ratio"?: number | null,"members_only"?: boolean,"price_belso_kor_huf"?: number,"price_external_huf"?: number | null,"price_tarsasagi_huf"?: number,"recording_bunny_id"?: string | null,"registration_closes_at"?: string | null,"registration_opens_at"?: string,"requires_retreat_unlock"?: boolean,"starts_at"?: string,"title"?: string,"waitlist_notified_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"invoices": {
                  Row: {
                    "amount_huf": number,"billing_entity": NonNullable<Json>,"country": string,"created_at": string,"currency": string,"description": string,"id": string,"invoice_provider": string,"issued_at": string,"product_code": string | null,"provider_invoice_id": string | null,"provider_invoice_number": string | null,"refunded_at": string | null,"refunded_huf": number,"region": Database["public"]['Enums']["revenue_region"],"stripe_invoice_id": string | null,"stripe_payment_intent_id": string | null,"user_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_huf": number,"billing_entity": NonNullable<Json>,"country": string,"created_at"?: string,"currency"?: string,"description": string,"id"?: string,"invoice_provider"?: string,"issued_at"?: string,"product_code"?: string | null,"provider_invoice_id"?: string | null,"provider_invoice_number"?: string | null,"refunded_at"?: string | null,"refunded_huf"?: number,"region": Database["public"]['Enums']["revenue_region"],"stripe_invoice_id"?: string | null,"stripe_payment_intent_id"?: string | null,"user_id"?: string | null
                  }
                  Update: {
                    "amount_huf"?: number,"billing_entity"?: NonNullable<Json>,"country"?: string,"created_at"?: string,"currency"?: string,"description"?: string,"id"?: string,"invoice_provider"?: string,"issued_at"?: string,"product_code"?: string | null,"provider_invoice_id"?: string | null,"provider_invoice_number"?: string | null,"refunded_at"?: string | null,"refunded_huf"?: number,"region"?: Database["public"]['Enums']["revenue_region"],"stripe_invoice_id"?: string | null,"stripe_payment_intent_id"?: string | null,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "invoices_product_code_fkey"
      columns: ["product_code"]
isOneToOne: false
      referencedRelation: "price_catalog"
      referencedColumns: ["code"]
    },{
      foreignKeyName: "invoices_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"journal_entries": {
                  Row: {
                    "body": string,"created_at": string,"entry_on": string,"id": string,"updated_at": string | null,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body": string,"created_at"?: string,"entry_on"?: string,"id"?: string,"updated_at"?: string | null,"user_id"?: string
                  }
                  Update: {
                    "body"?: string,"created_at"?: string,"entry_on"?: string,"id"?: string,"updated_at"?: string | null,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "journal_entries_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"kind_message_attempts": {
                  Row: {
                    "attempted_at": string,"attempted_by": string | null,"id": string,"message_id": string,"note": string | null,"success": boolean
                  }
                  ComputedFields: never
                  Insert: {
                    "attempted_at"?: string,"attempted_by"?: string | null,"id"?: string,"message_id": string,"note"?: string | null,"success": boolean
                  }
                  Update: {
                    "attempted_at"?: string,"attempted_by"?: string | null,"id"?: string,"message_id"?: string,"note"?: string | null,"success"?: boolean
                  }
                  Relationships: [
                    {
      foreignKeyName: "kind_message_attempts_attempted_by_fkey"
      columns: ["attempted_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "kind_message_attempts_message_id_fkey"
      columns: ["message_id"]
isOneToOne: false
      referencedRelation: "kind_messages"
      referencedColumns: ["id"]
    }
                  ]
                },"kind_messages": {
                  Row: {
                    "amount_huf": number,"anonymous": boolean,"attempts": number,"closed_at": string | null,"confirm_expires_at": string | null,"confirm_token_hash": string | null,"confirmed_at": string | null,"created_at": string,"delivered_at": string | null,"guest_email": string | null,"guest_name": string | null,"id": string,"invoice_id": string | null,"is_free": boolean,"kind": Database["public"]['Enums']["kind_message_kind"],"last_attempt_at": string | null,"message": string,"phone_purged_at": string | null,"recipient_name": string,"recipient_phone": string | null,"sender_id": string | null,"status": Database["public"]['Enums']["kind_message_status"]
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_huf"?: number,"anonymous"?: boolean,"attempts"?: number,"closed_at"?: string | null,"confirm_expires_at"?: string | null,"confirm_token_hash"?: string | null,"confirmed_at"?: string | null,"created_at"?: string,"delivered_at"?: string | null,"guest_email"?: string | null,"guest_name"?: string | null,"id"?: string,"invoice_id"?: string | null,"is_free": boolean,"kind"?: Database["public"]['Enums']["kind_message_kind"],"last_attempt_at"?: string | null,"message": string,"phone_purged_at"?: string | null,"recipient_name": string,"recipient_phone"?: string | null,"sender_id"?: string | null,"status"?: Database["public"]['Enums']["kind_message_status"]
                  }
                  Update: {
                    "amount_huf"?: number,"anonymous"?: boolean,"attempts"?: number,"closed_at"?: string | null,"confirm_expires_at"?: string | null,"confirm_token_hash"?: string | null,"confirmed_at"?: string | null,"created_at"?: string,"delivered_at"?: string | null,"guest_email"?: string | null,"guest_name"?: string | null,"id"?: string,"invoice_id"?: string | null,"is_free"?: boolean,"kind"?: Database["public"]['Enums']["kind_message_kind"],"last_attempt_at"?: string | null,"message"?: string,"phone_purged_at"?: string | null,"recipient_name"?: string,"recipient_phone"?: string | null,"sender_id"?: string | null,"status"?: Database["public"]['Enums']["kind_message_status"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "kind_messages_invoice_id_fkey"
      columns: ["invoice_id"]
isOneToOne: false
      referencedRelation: "invoices"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "kind_messages_sender_id_fkey"
      columns: ["sender_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"lesson_completions": {
                  Row: {
                    "created_at": string,"id": string,"lesson_id": string,"practiced_on": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"lesson_id": string,"practiced_on"?: string,"user_id"?: string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"lesson_id"?: string,"practiced_on"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "lesson_completions_lesson_id_fkey"
      columns: ["lesson_id"]
isOneToOne: false
      referencedRelation: "lessons"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lesson_completions_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"lessons": {
                  Row: {
                    "bunny_video_id": string | null,"created_at": string,"description": string | null,"duration_seconds": number | null,"id": string,"is_published": boolean,"kind": Database["public"]['Enums']["lesson_kind"],"module_id": string,"sort_order": number,"title": string,"track": string,"week_number": number
                  }
                  ComputedFields: never
                  Insert: {
                    "bunny_video_id"?: string | null,"created_at"?: string,"description"?: string | null,"duration_seconds"?: number | null,"id"?: string,"is_published"?: boolean,"kind": Database["public"]['Enums']["lesson_kind"],"module_id": string,"sort_order"?: number,"title": string,"track"?: string,"week_number": number
                  }
                  Update: {
                    "bunny_video_id"?: string | null,"created_at"?: string,"description"?: string | null,"duration_seconds"?: number | null,"id"?: string,"is_published"?: boolean,"kind"?: Database["public"]['Enums']["lesson_kind"],"module_id"?: string,"sort_order"?: number,"title"?: string,"track"?: string,"week_number"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "lessons_module_id_fkey"
      columns: ["module_id"]
isOneToOne: false
      referencedRelation: "modules"
      referencedColumns: ["id"]
    }
                  ]
                },"modules": {
                  Row: {
                    "created_at": string,"description": string | null,"id": string,"slug": string,"stage": number,"subtitle": string | null,"title": string,"total_weeks": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"slug": string,"stage": number,"subtitle"?: string | null,"title": string,"total_weeks"?: number | null
                  }
                  Update: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"slug"?: string,"stage"?: number,"subtitle"?: string | null,"title"?: string,"total_weeks"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"post_reactions": {
                  Row: {
                    "created_at": string,"kind": Database["public"]['Enums']["reaction_kind"],"post_id": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"kind": Database["public"]['Enums']["reaction_kind"],"post_id": string,"user_id"?: string
                  }
                  Update: {
                    "created_at"?: string,"kind"?: Database["public"]['Enums']["reaction_kind"],"post_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "post_reactions_post_id_fkey"
      columns: ["post_id"]
isOneToOne: false
      referencedRelation: "post_feed"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "post_reactions_post_id_fkey"
      columns: ["post_id"]
isOneToOne: false
      referencedRelation: "posts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "post_reactions_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"posts": {
                  Row: {
                    "announced_at": string | null,"author_id": string | null,"body": string,"created_at": string,"edited_at": string | null,"id": string,"is_hidden": boolean,"kind": Database["public"]['Enums']["post_kind"],"title": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "announced_at"?: string | null,"author_id"?: string | null,"body": string,"created_at"?: string,"edited_at"?: string | null,"id"?: string,"is_hidden"?: boolean,"kind"?: Database["public"]['Enums']["post_kind"],"title"?: string | null
                  }
                  Update: {
                    "announced_at"?: string | null,"author_id"?: string | null,"body"?: string,"created_at"?: string,"edited_at"?: string | null,"id"?: string,"is_hidden"?: boolean,"kind"?: Database["public"]['Enums']["post_kind"],"title"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "posts_author_id_fkey"
      columns: ["author_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"price_catalog": {
                  Row: {
                    "amount_huf": number,"billing_interval": Database["public"]['Enums']["billing_interval"] | null,"code": string,"is_active": boolean,"label": string,"stripe_product_id": string | null,"tier": Database["public"]['Enums']["membership_tier"] | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_huf": number,"billing_interval"?: Database["public"]['Enums']["billing_interval"] | null,"code": string,"is_active"?: boolean,"label": string,"stripe_product_id"?: string | null,"tier"?: Database["public"]['Enums']["membership_tier"] | null,"updated_at"?: string
                  }
                  Update: {
                    "amount_huf"?: number,"billing_interval"?: Database["public"]['Enums']["billing_interval"] | null,"code"?: string,"is_active"?: boolean,"label"?: string,"stripe_product_id"?: string | null,"tier"?: Database["public"]['Enums']["membership_tier"] | null,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"profiles": {
                  Row: {
                    "billing_interval": Database["public"]['Enums']["billing_interval"] | null,"bio": string | null,"cancel_at_period_end": boolean,"compass_answers": Json | null,"compass_completed_at": string | null,"compass_scores": Json | null,"consultations_period_start": string | null,"country": string | null,"created_at": string,"current_period_end": string | null,"current_stage_label": string | null,"display_name": string,"email": string,"email_token": string,"first_name": string | null,"free_consultations_remaining": number,"free_messages_remaining": number,"id": string,"ip3_purchased": boolean,"ip3_unlocked": boolean,"ip3_unlocked_at": string | null,"last_name": string | null,"leaderboard_hidden": boolean,"m2_purchased": boolean,"m2_unlocked": boolean,"m2_unlocked_at": string | null,"membership_ended_at": string | null,"membership_started_at": string | null,"nickname": string | null,"notify_admin_updates": boolean,"onboarded_at": string | null,"order_key": Database["public"]['Enums']["order_key"] | null,"past_due_since": string | null,"privat_kozlony_pro": boolean,"recurring_amount_huf": number | null,"retreat_unlocked": boolean,"role": Database["public"]['Enums']["user_role"],"stripe_customer_id": string | null,"stripe_subscription_id": string | null,"subscription_status": Database["public"]['Enums']["subscription_status"],"tier": Database["public"]['Enums']["membership_tier"],"trial_ends_at": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "billing_interval"?: Database["public"]['Enums']["billing_interval"] | null,"bio"?: string | null,"cancel_at_period_end"?: boolean,"compass_answers"?: Json | null,"compass_completed_at"?: string | null,"compass_scores"?: Json | null,"consultations_period_start"?: string | null,"country"?: string | null,"created_at"?: string,"current_period_end"?: string | null,"current_stage_label"?: string | null,"display_name"?: string,"email": string,"email_token"?: string,"first_name"?: string | null,"free_consultations_remaining"?: number,"free_messages_remaining"?: number,"id": string,"ip3_purchased"?: boolean,"ip3_unlocked"?: boolean,"ip3_unlocked_at"?: string | null,"last_name"?: string | null,"leaderboard_hidden"?: boolean,"m2_purchased"?: boolean,"m2_unlocked"?: boolean,"m2_unlocked_at"?: string | null,"membership_ended_at"?: string | null,"membership_started_at"?: string | null,"nickname"?: string | null,"notify_admin_updates"?: boolean,"onboarded_at"?: string | null,"order_key"?: Database["public"]['Enums']["order_key"] | null,"past_due_since"?: string | null,"privat_kozlony_pro"?: boolean,"recurring_amount_huf"?: number | null,"retreat_unlocked"?: boolean,"role"?: Database["public"]['Enums']["user_role"],"stripe_customer_id"?: string | null,"stripe_subscription_id"?: string | null,"subscription_status"?: Database["public"]['Enums']["subscription_status"],"tier"?: Database["public"]['Enums']["membership_tier"],"trial_ends_at"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "billing_interval"?: Database["public"]['Enums']["billing_interval"] | null,"bio"?: string | null,"cancel_at_period_end"?: boolean,"compass_answers"?: Json | null,"compass_completed_at"?: string | null,"compass_scores"?: Json | null,"consultations_period_start"?: string | null,"country"?: string | null,"created_at"?: string,"current_period_end"?: string | null,"current_stage_label"?: string | null,"display_name"?: string,"email"?: string,"email_token"?: string,"first_name"?: string | null,"free_consultations_remaining"?: number,"free_messages_remaining"?: number,"id"?: string,"ip3_purchased"?: boolean,"ip3_unlocked"?: boolean,"ip3_unlocked_at"?: string | null,"last_name"?: string | null,"leaderboard_hidden"?: boolean,"m2_purchased"?: boolean,"m2_unlocked"?: boolean,"m2_unlocked_at"?: string | null,"membership_ended_at"?: string | null,"membership_started_at"?: string | null,"nickname"?: string | null,"notify_admin_updates"?: boolean,"onboarded_at"?: string | null,"order_key"?: Database["public"]['Enums']["order_key"] | null,"past_due_since"?: string | null,"privat_kozlony_pro"?: boolean,"recurring_amount_huf"?: number | null,"retreat_unlocked"?: boolean,"role"?: Database["public"]['Enums']["user_role"],"stripe_customer_id"?: string | null,"stripe_subscription_id"?: string | null,"subscription_status"?: Database["public"]['Enums']["subscription_status"],"tier"?: Database["public"]['Enums']["membership_tier"],"trial_ends_at"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"program_enrollments": {
                  Row: {
                    "admin_note": string | null,"application_id": string | null,"closed_at": string | null,"created_at": string,"id": string,"installments_paid": number,"installments_total": number | null,"offer_id": string | null,"past_due_since": string | null,"payment_plan": string | null,"practice_plan": string | null,"stage2_from": string,"starts_on": string,"status": Database["public"]['Enums']["enrollment_status"],"stripe_customer_id": string | null,"stripe_subscription_id": string | null,"user_id": string,"_enrollment_open": boolean | null
                  }
                  ComputedFields: "_enrollment_open"
                  Insert: {
                    "admin_note"?: string | null,"application_id"?: string | null,"closed_at"?: string | null,"created_at"?: string,"id"?: string,"installments_paid"?: number,"installments_total"?: number | null,"offer_id"?: string | null,"past_due_since"?: string | null,"payment_plan"?: string | null,"practice_plan"?: string | null,"stage2_from": string,"starts_on": string,"status"?: Database["public"]['Enums']["enrollment_status"],"stripe_customer_id"?: string | null,"stripe_subscription_id"?: string | null,"user_id": string
                  }
                  Update: {
                    "admin_note"?: string | null,"application_id"?: string | null,"closed_at"?: string | null,"created_at"?: string,"id"?: string,"installments_paid"?: number,"installments_total"?: number | null,"offer_id"?: string | null,"past_due_since"?: string | null,"payment_plan"?: string | null,"practice_plan"?: string | null,"stage2_from"?: string,"starts_on"?: string,"status"?: Database["public"]['Enums']["enrollment_status"],"stripe_customer_id"?: string | null,"stripe_subscription_id"?: string | null,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "program_enrollments_application_id_fkey"
      columns: ["application_id"]
isOneToOne: false
      referencedRelation: "applications"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "program_enrollments_offer_id_fkey"
      columns: ["offer_id"]
isOneToOne: false
      referencedRelation: "program_payment_offers"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "program_enrollments_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"program_payment_offers": {
                  Row: {
                    "application_id": string | null,"created_at": string,"email": string,"enrollment_id": string | null,"full_name": string,"id": string,"paid_at": string | null,"plan": string | null,"starts_on": string,"status": Database["public"]['Enums']["payment_offer_status"],"stripe_checkout_session_id": string | null,"token": string
                  }
                  ComputedFields: never
                  Insert: {
                    "application_id"?: string | null,"created_at"?: string,"email": string,"enrollment_id"?: string | null,"full_name": string,"id"?: string,"paid_at"?: string | null,"plan"?: string | null,"starts_on": string,"status"?: Database["public"]['Enums']["payment_offer_status"],"stripe_checkout_session_id"?: string | null,"token"?: string
                  }
                  Update: {
                    "application_id"?: string | null,"created_at"?: string,"email"?: string,"enrollment_id"?: string | null,"full_name"?: string,"id"?: string,"paid_at"?: string | null,"plan"?: string | null,"starts_on"?: string,"status"?: Database["public"]['Enums']["payment_offer_status"],"stripe_checkout_session_id"?: string | null,"token"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "program_payment_offers_application_id_fkey"
      columns: ["application_id"]
isOneToOne: false
      referencedRelation: "applications"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "program_payment_offers_enrollment_fk"
      columns: ["enrollment_id"]
isOneToOne: false
      referencedRelation: "program_enrollments"
      referencedColumns: ["id"]
    }
                  ]
                },"program_sessions": {
                  Row: {
                    "created_at": string,"duration_minutes": number,"enrollment_id": string,"id": string,"meet_url": string | null,"note": string | null,"starts_at": string,"status": Database["public"]['Enums']["program_session_status"]
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"duration_minutes": number,"enrollment_id": string,"id"?: string,"meet_url"?: string | null,"note"?: string | null,"starts_at": string,"status"?: Database["public"]['Enums']["program_session_status"]
                  }
                  Update: {
                    "created_at"?: string,"duration_minutes"?: number,"enrollment_id"?: string,"id"?: string,"meet_url"?: string | null,"note"?: string | null,"starts_at"?: string,"status"?: Database["public"]['Enums']["program_session_status"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "program_sessions_enrollment_id_fkey"
      columns: ["enrollment_id"]
isOneToOne: false
      referencedRelation: "program_enrollments"
      referencedColumns: ["id"]
    }
                  ]
                },"progression_requests": {
                  Row: {
                    "admin_note": string | null,"consultation_at": string | null,"created_at": string,"decided_at": string | null,"decided_by": string | null,"id": string,"note": string | null,"status": Database["public"]['Enums']["progression_status"],"target_stage": number,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "admin_note"?: string | null,"consultation_at"?: string | null,"created_at"?: string,"decided_at"?: string | null,"decided_by"?: string | null,"id"?: string,"note"?: string | null,"status"?: Database["public"]['Enums']["progression_status"],"target_stage": number,"user_id": string
                  }
                  Update: {
                    "admin_note"?: string | null,"consultation_at"?: string | null,"created_at"?: string,"decided_at"?: string | null,"decided_by"?: string | null,"id"?: string,"note"?: string | null,"status"?: Database["public"]['Enums']["progression_status"],"target_stage"?: number,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "progression_requests_decided_by_fkey"
      columns: ["decided_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "progression_requests_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"purchase_consents": {
                  Row: {
                    "consent_kind": string,"consented_at": string,"email": string,"id": string,"ip_address": unknown,"product_code": string | null,"stripe_checkout_session_id": string | null,"terms_version": string,"user_agent": string | null,"user_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "consent_kind"?: string,"consented_at"?: string,"email": string,"id"?: string,"ip_address"?: unknown,"product_code"?: string | null,"stripe_checkout_session_id"?: string | null,"terms_version": string,"user_agent"?: string | null,"user_id"?: string | null
                  }
                  Update: {
                    "consent_kind"?: string,"consented_at"?: string,"email"?: string,"id"?: string,"ip_address"?: unknown,"product_code"?: string | null,"stripe_checkout_session_id"?: string | null,"terms_version"?: string,"user_agent"?: string | null,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "purchase_consents_product_code_fkey"
      columns: ["product_code"]
isOneToOne: false
      referencedRelation: "price_catalog"
      referencedColumns: ["code"]
    },{
      foreignKeyName: "purchase_consents_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"revenue_limits": {
                  Row: {
                    "kata_limit_huf": number,"note": string | null,"vat_exemption_limit_huf": number,"year": number
                  }
                  ComputedFields: never
                  Insert: {
                    "kata_limit_huf": number,"note"?: string | null,"vat_exemption_limit_huf": number,"year": number
                  }
                  Update: {
                    "kata_limit_huf"?: number,"note"?: string | null,"vat_exemption_limit_huf"?: number,"year"?: number
                  }
                  Relationships: [
                    
                  ]
                },"open_evening_waitlist": {
                  Row: {
                    "id": string,"created_at": string,"email": string,"first_name": string,"source": string | null,"privacy_consent_at": string,"unsubscribe_token": string,"unsubscribed_at": string | null,"last_notified_at": string | null,"confirm_token": string,"confirm_sent_at": string | null,"confirmed_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"created_at"?: string,"email": string,"first_name": string,"source"?: string | null,"privacy_consent_at": string,"unsubscribe_token"?: string,"unsubscribed_at"?: string | null,"last_notified_at"?: string | null,"confirm_token"?: string,"confirm_sent_at"?: string | null,"confirmed_at"?: string | null
                  }
                  Update: {
                    "id"?: string,"created_at"?: string,"email"?: string,"first_name"?: string,"source"?: string | null,"privacy_consent_at"?: string,"unsubscribe_token"?: string,"unsubscribed_at"?: string | null,"last_notified_at"?: string | null,"confirm_token"?: string,"confirm_sent_at"?: string | null,"confirmed_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"subscriber_tags": {
                  Row: {
                    "subscriber_id": string,"tag": string,"first_at": string,"last_at": string,"hits": number,"via": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "subscriber_id"?: string,"tag"?: string,"first_at"?: string,"last_at"?: string,"hits"?: number,"via"?: string | null
                  }
                  Update: {
                    "subscriber_id"?: string,"tag"?: string,"first_at"?: string,"last_at"?: string,"hits"?: number,"via"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"sequence_enrollments": {
                  Row: {
                    "id": string,"subscriber_id": string,"sequence": string,"step": number,"status": string,"next_send_at": string | null,"locked_until": string | null,"failures": number,"trigger_tag": string | null,"context": Json,"created_at": string,"completed_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"subscriber_id"?: string,"sequence"?: string,"step"?: number,"status"?: string,"next_send_at"?: string | null,"locked_until"?: string | null,"failures"?: number,"trigger_tag"?: string | null,"context"?: Json,"created_at"?: string,"completed_at"?: string | null
                  }
                  Update: {
                    "id"?: string,"subscriber_id"?: string,"sequence"?: string,"step"?: number,"status"?: string,"next_send_at"?: string | null,"locked_until"?: string | null,"failures"?: number,"trigger_tag"?: string | null,"context"?: Json,"created_at"?: string,"completed_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"sequence_sends": {
                  Row: {
                    "id": number,"enrollment_id": string | null,"subscriber_id": string | null,"sequence": string,"step": number,"resend_id": string | null,"sent_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: number,"enrollment_id"?: string | null,"subscriber_id"?: string | null,"sequence"?: string,"step"?: number,"resend_id"?: string | null,"sent_at"?: string
                  }
                  Update: {
                    "id"?: number,"enrollment_id"?: string | null,"subscriber_id"?: string | null,"sequence"?: string,"step"?: number,"resend_id"?: string | null,"sent_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"link_clicks": {
                  Row: {
                    "id": number,"subscriber_id": string | null,"link_key": string,"letter": string | null,"suspect": boolean,"at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: number,"subscriber_id"?: string | null,"link_key"?: string,"letter"?: string | null,"suspect"?: boolean,"at"?: string
                  }
                  Update: {
                    "id"?: number,"subscriber_id"?: string | null,"link_key"?: string,"letter"?: string | null,"suspect"?: boolean,"at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"rate_limit_hits": {
                  Row: {
                    "bucket": string,"key": string,"window_start": string,"hits": number
                  }
                  ComputedFields: never
                  Insert: {
                    "bucket": string,"key": string,"window_start": string,"hits"?: number
                  }
                  Update: {
                    "bucket"?: string,"key"?: string,"window_start"?: string,"hits"?: number
                  }
                  Relationships: [
                    
                  ]
                },"gdpr_requests": {
                  Row: {
                    "created_at": string,"done_by": string | null,"email_sha256": string,"id": string,"kind": string,"summary": NonNullable<Json>
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"done_by"?: string | null,"email_sha256": string,"id"?: string,"kind": string,"summary"?: NonNullable<Json>
                  }
                  Update: {
                    "created_at"?: string,"done_by"?: string | null,"email_sha256"?: string,"id"?: string,"kind"?: string,"summary"?: NonNullable<Json>
                  }
                  Relationships: [
                    
                  ]
                },"ops_http_failures": {
                  Row: {
                    "created_at": string,"error": string | null,"response_id": number,"status_code": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at": string,"error"?: string | null,"response_id": number,"status_code"?: number | null
                  }
                  Update: {
                    "created_at"?: string,"error"?: string | null,"response_id"?: number,"status_code"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"app_errors": {
                  Row: {
                    "fingerprint": string,"route": string,"message": string,"kind": string,"hits": number,"first_at": string,"last_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "fingerprint": string,"route": string,"message": string,"kind"?: string,"hits"?: number,"first_at"?: string,"last_at"?: string
                  }
                  Update: {
                    "fingerprint"?: string,"route"?: string,"message"?: string,"kind"?: string,"hits"?: number,"first_at"?: string,"last_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"csp_reports": {
                  Row: {
                    "fingerprint": string,"directive": string,"blocked": string,"page": string,"disposition": string,"hits": number,"first_at": string,"last_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "fingerprint": string,"directive": string,"blocked": string,"page": string,"disposition": string,"hits"?: number,"first_at"?: string,"last_at"?: string
                  }
                  Update: {
                    "fingerprint"?: string,"directive"?: string,"blocked"?: string,"page"?: string,"disposition"?: string,"hits"?: number,"first_at"?: string,"last_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"ops_heartbeats": {
                  Row: {
                    "name": string,"last_at": string,"max_gap": unknown,"alerted_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "name": string,"last_at"?: string,"max_gap": unknown,"alerted_at"?: string | null
                  }
                  Update: {
                    "name"?: string,"last_at"?: string,"max_gap"?: unknown,"alerted_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"ops_alert_state": {
                  Row: {
                    "id": number,"last_at": string,"quota_alert_day": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: number,"last_at"?: string,"quota_alert_day"?: string | null
                  }
                  Update: {
                    "id"?: number,"last_at"?: string,"quota_alert_day"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"stripe_events": {
                  Row: {
                    "error": string | null,"id": string,"locked_at": string | null,"payload": Json | null,"processed_at": string | null,"received_at": string,"type": string
                  }
                  ComputedFields: never
                  Insert: {
                    "error"?: string | null,"id": string,"locked_at"?: string | null,"payload": Json | null,"processed_at"?: string | null,"received_at"?: string,"type": string
                  }
                  Update: {
                    "error"?: string | null,"id"?: string,"locked_at"?: string | null,"payload"?: Json | null,"processed_at"?: string | null,"received_at"?: string,"type"?: string
                  }
                  Relationships: [
                    
                  ]
                },"trial_usage": {
                  Row: {
                    "card_fingerprint": string | null,"email_normalized": string,"id": string,"stripe_subscription_id": string | null,"used_at": string,"user_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "card_fingerprint"?: string | null,"email_normalized": string,"id"?: string,"stripe_subscription_id"?: string | null,"used_at"?: string,"user_id"?: string | null
                  }
                  Update: {
                    "card_fingerprint"?: string | null,"email_normalized"?: string,"id"?: string,"stripe_subscription_id"?: string | null,"used_at"?: string,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "trial_usage_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"weekly_reports": {
                  Row: {
                    "admin_reply": string | null,"created_at": string,"enrollment_id": string,"id": string,"practice_days": number,"question": string | null,"replied_at": string | null,"updated_at": string,"was_hard": string | null,"week_start": string,"went_well": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "admin_reply"?: string | null,"created_at"?: string,"enrollment_id": string,"id"?: string,"practice_days": number,"question"?: string | null,"replied_at"?: string | null,"updated_at"?: string,"was_hard"?: string | null,"week_start": string,"went_well"?: string | null
                  }
                  Update: {
                    "admin_reply"?: string | null,"created_at"?: string,"enrollment_id"?: string,"id"?: string,"practice_days"?: number,"question"?: string | null,"replied_at"?: string | null,"updated_at"?: string,"was_hard"?: string | null,"week_start"?: string,"went_well"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "weekly_reports_enrollment_id_fkey"
      columns: ["enrollment_id"]
isOneToOne: false
      referencedRelation: "program_enrollments"
      referencedColumns: ["id"]
    }
                  ]
                },"xp_events": {
                  Row: {
                    "created_at": string,"cycle_started_at": string,"earned_on": string,"id": number,"source": Database["public"]['Enums']["xp_source"],"source_ref": string,"user_id": string,"xp": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"cycle_started_at": string,"earned_on"?: string,"id"?: never,"source": Database["public"]['Enums']["xp_source"],"source_ref": string,"user_id": string,"xp": number
                  }
                  Update: {
                    "created_at"?: string,"cycle_started_at"?: string,"earned_on"?: string,"id"?: never,"source"?: Database["public"]['Enums']["xp_source"],"source_ref"?: string,"user_id"?: string,"xp"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "xp_events_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            "post_feed": {
                  Row: {
                    "author_id": string | null,"body": string,"comment_count": number | null,"created_at": string,"edited_at": string | null,"hasonlot_count": number | null,"id": string,"is_unanswered": boolean | null,"kind": Database["public"]['Enums']["post_kind"],"koszonom_count": number | null,"title": string | null
                  }
                  ComputedFields: never
                  Insert: {
                           "author_id"?: string | null,"body"?: string | null,"comment_count"?: never,"created_at"?: string | null,"edited_at"?: string | null,"hasonlot_count"?: never,"id"?: string | null,"is_unanswered"?: never,"kind"?: Database["public"]['Enums']["post_kind"] | null,"koszonom_count"?: never,"title"?: string | null
                         }
                        Update: {
                           "author_id"?: string | null,"body"?: string | null,"comment_count"?: never,"created_at"?: string | null,"edited_at"?: string | null,"hasonlot_count"?: never,"id"?: string | null,"is_unanswered"?: never,"kind"?: Database["public"]['Enums']["post_kind"] | null,"koszonom_count"?: never,"title"?: string | null
                         }
                        Relationships: [
                    {
      foreignKeyName: "posts_author_id_fkey"
      columns: ["author_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Functions: {
            "_award_xp":
{ Args: { "p_on"?: string,"p_ref": string,"p_source": Database["public"]['Enums']["xp_source"],"p_user": string }; Returns: number
                           },
"_enrollment_open":
{ Args: { "e": Omit<Database["public"]['Tables']["program_enrollments"]['Row'], Database["public"]['Tables']["program_enrollments"]['ComputedFields']> }; Returns: boolean
                           },
"_leaderboard_scores":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "user_id": string,"xp": number
            }[]
                           },
"_member_week":
{ Args: { "p_stage": number,"p_user": string }; Returns: number
                           },
"_period_start":
{ Args: { "p_day"?: string,"p_period": string }; Returns: string
                           },
"_require_service_role":
{ Args: Record<PropertyKey, never>; Returns: undefined
                           },
"_revenue_status_internal":
{ Args: { "p_year"?: number }; Returns: Json
                           },
"_stage_label":
{ Args: { "p_user": string }; Returns: string
                           },
"accept_hike_invitation":
{ Args: { "p_token": string }; Returns: {
              "attended_at": string | null,
"cancelled_at": string | null,
"created_at": string,
"details_purged_at": string | null,
"event_id": string,
"guest_email": string | null,
"guest_name": string | null,
"health_consent_at": string | null,
"hold_expires_at": string | null,
"id": string,
"is_member_seat": boolean,
"phone": string | null,
"price_huf": number,
"safety_note": string | null,
"status": Database["public"]['Enums']["registration_status"],
"tier_at_booking": Database["public"]['Enums']["membership_tier"] | null,
"user_id": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "event_registrations"
        isOneToOne: true
        isSetofReturn: false
      } },
"admin_close_destination_poll":
{ Args: { "p_option_id"?: string,"p_poll_id": string }; Returns: {
              "announced_at": string | null,
"closes_at": string,
"created_at": string,
"description": string | null,
"event_id": string | null,
"id": string,
"month": string,
"opens_at": string,
"title": string,
"winning_option_id": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "destination_polls"
        isOneToOne: true
        isSetofReturn: false
      } },
"admin_close_kind_message":
{ Args: { "p_failed": boolean,"p_message": string,"p_note"?: string }; Returns: {
              "amount_huf": number,
"anonymous": boolean,
"attempts": number,
"closed_at": string | null,
"confirm_expires_at": string | null,
"confirm_token_hash": string | null,
"confirmed_at": string | null,
"created_at": string,
"delivered_at": string | null,
"guest_email": string | null,
"guest_name": string | null,
"id": string,
"invoice_id": string | null,
"is_free": boolean,
"kind": Database["public"]['Enums']["kind_message_kind"],
"last_attempt_at": string | null,
"message": string,
"phone_purged_at": string | null,
"recipient_name": string,
"recipient_phone": string | null,
"sender_id": string | null,
"status": Database["public"]['Enums']["kind_message_status"]
            }
                          SetofOptions: {
        from: "*"
        to: "kind_messages"
        isOneToOne: true
        isSetofReturn: false
      } },
"admin_decide_progression":
{ Args: { "p_admin_note"?: string,"p_approve": boolean,"p_request_id": string }; Returns: {
              "admin_note": string | null,
"consultation_at": string | null,
"created_at": string,
"decided_at": string | null,
"decided_by": string | null,
"id": string,
"note": string | null,
"status": Database["public"]['Enums']["progression_status"],
"target_stage": number,
"user_id": string
            }
                          SetofOptions: {
        from: "*"
        to: "progression_requests"
        isOneToOne: true
        isSetofReturn: false
      } },
"admin_enrollment_notes":
{ Args: { "p_enrollment_id": string }; Returns: string
                           },
"admin_kind_message_queue":
{ Args: Record<PropertyKey, never>; Returns: {
              "amount_huf": number,
"anonymous": boolean,
"attempts": number,
"closed_at": string | null,
"confirm_expires_at": string | null,
"confirm_token_hash": string | null,
"confirmed_at": string | null,
"created_at": string,
"delivered_at": string | null,
"guest_email": string | null,
"guest_name": string | null,
"id": string,
"invoice_id": string | null,
"is_free": boolean,
"kind": Database["public"]['Enums']["kind_message_kind"],
"last_attempt_at": string | null,
"message": string,
"phone_purged_at": string | null,
"recipient_name": string,
"recipient_phone": string | null,
"sender_id": string | null,
"status": Database["public"]['Enums']["kind_message_status"]
            }[]
                          SetofOptions: {
        from: "*"
        to: "kind_messages"
        isOneToOne: false
        isSetofReturn: true
      } },
"admin_quarter_top10":
{ Args: { "p_day"?: string }; Returns: {
              "display_name": string,"email": string,"pos": number,"user_id": string,"xp": number
            }[]
                           },
"admin_record_kind_message_attempt":
{ Args: { "p_message": string,"p_note"?: string,"p_success": boolean }; Returns: {
              "amount_huf": number,
"anonymous": boolean,
"attempts": number,
"closed_at": string | null,
"confirm_expires_at": string | null,
"confirm_token_hash": string | null,
"confirmed_at": string | null,
"created_at": string,
"delivered_at": string | null,
"guest_email": string | null,
"guest_name": string | null,
"id": string,
"invoice_id": string | null,
"is_free": boolean,
"kind": Database["public"]['Enums']["kind_message_kind"],
"last_attempt_at": string | null,
"message": string,
"phone_purged_at": string | null,
"recipient_name": string,
"recipient_phone": string | null,
"sender_id": string | null,
"status": Database["public"]['Enums']["kind_message_status"]
            }
                          SetofOptions: {
        from: "*"
        to: "kind_messages"
        isOneToOne: true
        isSetofReturn: false
      } },
"announcement_recipients":
{ Args: Record<PropertyKey, never>; Returns: {
              "email": string,"email_token": string,"first_name": string
            }[]
                           },
"application_booking_info":
{ Args: { "p_token": string }; Returns: Json
                           },
"award_external_xp":
{ Args: { "p_on"?: string,"p_ref": string,"p_source": Database["public"]['Enums']["xp_source"],"p_user": string }; Returns: number
                           },
"book_consultation_slot":
{ Args: { "p_slot_id": string,"p_token": string }; Returns: {
              "application_id": string | null,
"booked_at": string | null,
"created_at": string,
"duration_minutes": number,
"id": string,
"meet_url": string | null,
"starts_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "consultation_slots"
        isOneToOne: true
        isSetofReturn: false
      } },
"book_event":
{ Args: { "p_event_id": string }; Returns: {
              "attended_at": string | null,
"cancelled_at": string | null,
"created_at": string,
"details_purged_at": string | null,
"event_id": string,
"guest_email": string | null,
"guest_name": string | null,
"health_consent_at": string | null,
"hold_expires_at": string | null,
"id": string,
"is_member_seat": boolean,
"phone": string | null,
"price_huf": number,
"safety_note": string | null,
"status": Database["public"]['Enums']["registration_status"],
"tier_at_booking": Database["public"]['Enums']["membership_tier"] | null,
"user_id": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "event_registrations"
        isOneToOne: true
        isSetofReturn: false
      } },
"book_free_consultation":
{ Args: { "p_note"?: string,"p_requested_for"?: string }; Returns: {
              "created_at": string,
"id": string,
"invoice_id": string | null,
"is_free": boolean,
"note": string | null,
"price_huf": number,
"requested_for": string | null,
"status": Database["public"]['Enums']["consultation_status"],
"user_id": string
            }
                          SetofOptions: {
        from: "*"
        to: "consultations"
        isOneToOne: true
        isSetofReturn: false
      } },
"budapest_today":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"can_access_lesson":
{ Args: { "p_module_id": string,"p_week": number }; Returns: boolean
                           },
"can_access_stage":
{ Args: { "p_stage": number }; Returns: boolean
                           },
"cancel_hike_invitation":
{ Args: { "p_invitation_id": string }; Returns: undefined
                           },
"cancel_my_registration":
{ Args: { "p_registration_id": string }; Returns: {
              "attended_at": string | null,
"cancelled_at": string | null,
"created_at": string,
"details_purged_at": string | null,
"event_id": string,
"guest_email": string | null,
"guest_name": string | null,
"health_consent_at": string | null,
"hold_expires_at": string | null,
"id": string,
"is_member_seat": boolean,
"phone": string | null,
"price_huf": number,
"safety_note": string | null,
"status": Database["public"]['Enums']["registration_status"],
"tier_at_booking": Database["public"]['Enums']["membership_tier"] | null,
"user_id": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "event_registrations"
        isOneToOne: true
        isSetofReturn: false
      } },
"cast_destination_vote":
{ Args: { "p_option_id": string,"p_poll_id": string }; Returns: {
              "created_at": string,
"option_id": string,
"poll_id": string,
"updated_at": string,
"user_id": string
            }
                          SetofOptions: {
        from: "*"
        to: "destination_votes"
        isOneToOne: true
        isSetofReturn: false
      } },
"claim_announcement":
{ Args: { "p_id": string,"p_kind": string }; Returns: boolean
                           },
"community_authors":
{ Args: { "p_ids": (string)[] }; Returns: {
              "current_stage_label": string,"display_name": string,"id": string,"is_current_member": boolean
            }[]
                           },
"compass_questionnaire":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"confirm_kind_message":
{ Args: { "p_token": string }; Returns: {
              "amount_huf": number,
"anonymous": boolean,
"attempts": number,
"closed_at": string | null,
"confirm_expires_at": string | null,
"confirm_token_hash": string | null,
"confirmed_at": string | null,
"created_at": string,
"delivered_at": string | null,
"guest_email": string | null,
"guest_name": string | null,
"id": string,
"invoice_id": string | null,
"is_free": boolean,
"kind": Database["public"]['Enums']["kind_message_kind"],
"last_attempt_at": string | null,
"message": string,
"phone_purged_at": string | null,
"recipient_name": string,
"recipient_phone": string | null,
"sender_id": string | null,
"status": Database["public"]['Enums']["kind_message_status"]
            }
                          SetofOptions: {
        from: "*"
        to: "kind_messages"
        isOneToOne: true
        isSetofReturn: false
      } },
"confirm_paid_consultation":
{ Args: { "p_consultation": string,"p_invoice"?: string }; Returns: {
              "created_at": string,
"id": string,
"invoice_id": string | null,
"is_free": boolean,
"note": string | null,
"price_huf": number,
"requested_for": string | null,
"status": Database["public"]['Enums']["consultation_status"],
"user_id": string
            }
                          SetofOptions: {
        from: "*"
        to: "consultations"
        isOneToOne: true
        isSetofReturn: false
      } },
"confirm_paid_kind_message":
{ Args: { "p_invoice"?: string,"p_message": string }; Returns: {
              "amount_huf": number,
"anonymous": boolean,
"attempts": number,
"closed_at": string | null,
"confirm_expires_at": string | null,
"confirm_token_hash": string | null,
"confirmed_at": string | null,
"created_at": string,
"delivered_at": string | null,
"guest_email": string | null,
"guest_name": string | null,
"id": string,
"invoice_id": string | null,
"is_free": boolean,
"kind": Database["public"]['Enums']["kind_message_kind"],
"last_attempt_at": string | null,
"message": string,
"phone_purged_at": string | null,
"recipient_name": string,
"recipient_phone": string | null,
"sender_id": string | null,
"status": Database["public"]['Enums']["kind_message_status"]
            }
                          SetofOptions: {
        from: "*"
        to: "kind_messages"
        isOneToOne: true
        isSetofReturn: false
      } },
"confirm_registration_payment":
{ Args: { "p_registration_id": string }; Returns: {
              "attended_at": string | null,
"cancelled_at": string | null,
"created_at": string,
"details_purged_at": string | null,
"event_id": string,
"guest_email": string | null,
"guest_name": string | null,
"health_consent_at": string | null,
"hold_expires_at": string | null,
"id": string,
"is_member_seat": boolean,
"phone": string | null,
"price_huf": number,
"safety_note": string | null,
"status": Database["public"]['Enums']["registration_status"],
"tier_at_booking": Database["public"]['Enums']["membership_tier"] | null,
"user_id": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "event_registrations"
        isOneToOne: true
        isSetofReturn: false
      } },
"create_paid_consultation":
{ Args: { "p_note"?: string,"p_requested_for"?: string,"p_user": string }; Returns: {
              "created_at": string,
"id": string,
"invoice_id": string | null,
"is_free": boolean,
"note": string | null,
"price_huf": number,
"requested_for": string | null,
"status": Database["public"]['Enums']["consultation_status"],
"user_id": string
            }
                          SetofOptions: {
        from: "*"
        to: "consultations"
        isOneToOne: true
        isSetofReturn: false
      } },
"create_paid_kind_message":
{ Args: { "p_amount_huf": number,"p_message": string,"p_recipient_name": string,"p_recipient_phone": string,"p_sender": string }; Returns: string
                           },
"current_week":
{ Args: { "p_stage": number }; Returns: number
                           },
"destination_poll_results":
{ Args: { "p_poll_id": string }; Returns: {
              "is_winner": boolean,"name": string,"option_id": string,"votes": number
            }[]
                           },
"has_member_access":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"invite_hike_guest":
{ Args: { "p_event_id": string,"p_guest_email": string,"p_guest_name": string }; Returns: string
                           },
"is_admin":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"is_paying_member":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"is_program_participant":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"is_superadmin":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"join_live_event":
{ Args: { "p_event_id": string }; Returns: {
              "ends_at": string,"join_url": string,"role": string,"room": string,"title": string
            }[]
                           },
"kata_revenue_status":
{ Args: { "p_year"?: number }; Returns: Json
                           },
"leaderboard":
{ Args: { "p_period"?: string }; Returns: Json
                           },
"membership_ended":
{ Args: { "p_user": string }; Returns: {
              "billing_interval": Database["public"]['Enums']["billing_interval"] | null,
"bio": string | null,
"cancel_at_period_end": boolean,
"compass_answers": Json | null,
"compass_completed_at": string | null,
"compass_scores": Json | null,
"consultations_period_start": string | null,
"country": string | null,
"created_at": string,
"current_period_end": string | null,
"current_stage_label": string | null,
"display_name": string,
"email": string,
"email_token": string,
"first_name": string | null,
"free_consultations_remaining": number,
"free_messages_remaining": number,
"id": string,
"ip3_purchased": boolean,
"ip3_unlocked": boolean,
"ip3_unlocked_at": string | null,
"last_name": string | null,
"leaderboard_hidden": boolean,
"m2_purchased": boolean,
"m2_unlocked": boolean,
"m2_unlocked_at": string | null,
"membership_ended_at": string | null,
"membership_started_at": string | null,
"nickname": string | null,
"notify_admin_updates": boolean,
"onboarded_at": string | null,
"order_key": Database["public"]['Enums']["order_key"] | null,
"past_due_since": string | null,
"privat_kozlony_pro": boolean,
"recurring_amount_huf": number | null,
"retreat_unlocked": boolean,
"role": Database["public"]['Enums']["user_role"],
"stripe_customer_id": string | null,
"stripe_subscription_id": string | null,
"subscription_status": Database["public"]['Enums']["subscription_status"],
"tier": Database["public"]['Enums']["membership_tier"],
"trial_ends_at": string | null,
"updated_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "profiles"
        isOneToOne: true
        isSetofReturn: false
      } },
"membership_payment_failed":
{ Args: { "p_user": string }; Returns: boolean
                           },
"membership_payment_succeeded":
{ Args: { "p_amount_huf": number,"p_interval": Database["public"]['Enums']["billing_interval"],"p_period_end": string,"p_tier": Database["public"]['Enums']["membership_tier"],"p_user": string }; Returns: {
              "billing_interval": Database["public"]['Enums']["billing_interval"] | null,
"bio": string | null,
"cancel_at_period_end": boolean,
"compass_answers": Json | null,
"compass_completed_at": string | null,
"compass_scores": Json | null,
"consultations_period_start": string | null,
"country": string | null,
"created_at": string,
"current_period_end": string | null,
"current_stage_label": string | null,
"display_name": string,
"email": string,
"email_token": string,
"first_name": string | null,
"free_consultations_remaining": number,
"free_messages_remaining": number,
"id": string,
"ip3_purchased": boolean,
"ip3_unlocked": boolean,
"ip3_unlocked_at": string | null,
"last_name": string | null,
"leaderboard_hidden": boolean,
"m2_purchased": boolean,
"m2_unlocked": boolean,
"m2_unlocked_at": string | null,
"membership_ended_at": string | null,
"membership_started_at": string | null,
"nickname": string | null,
"notify_admin_updates": boolean,
"onboarded_at": string | null,
"order_key": Database["public"]['Enums']["order_key"] | null,
"past_due_since": string | null,
"privat_kozlony_pro": boolean,
"recurring_amount_huf": number | null,
"retreat_unlocked": boolean,
"role": Database["public"]['Enums']["user_role"],
"stripe_customer_id": string | null,
"stripe_subscription_id": string | null,
"subscription_status": Database["public"]['Enums']["subscription_status"],
"tier": Database["public"]['Enums']["membership_tier"],
"trial_ends_at": string | null,
"updated_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "profiles"
        isOneToOne: true
        isSetofReturn: false
      } },
"membership_stage_purchased":
{ Args: { "p_code": string,"p_user": string }; Returns: {
              "billing_interval": Database["public"]['Enums']["billing_interval"] | null,
"bio": string | null,
"cancel_at_period_end": boolean,
"compass_answers": Json | null,
"compass_completed_at": string | null,
"compass_scores": Json | null,
"consultations_period_start": string | null,
"country": string | null,
"created_at": string,
"current_period_end": string | null,
"current_stage_label": string | null,
"display_name": string,
"email": string,
"email_token": string,
"first_name": string | null,
"free_consultations_remaining": number,
"free_messages_remaining": number,
"id": string,
"ip3_purchased": boolean,
"ip3_unlocked": boolean,
"ip3_unlocked_at": string | null,
"last_name": string | null,
"leaderboard_hidden": boolean,
"m2_purchased": boolean,
"m2_unlocked": boolean,
"m2_unlocked_at": string | null,
"membership_ended_at": string | null,
"membership_started_at": string | null,
"nickname": string | null,
"notify_admin_updates": boolean,
"onboarded_at": string | null,
"order_key": Database["public"]['Enums']["order_key"] | null,
"past_due_since": string | null,
"privat_kozlony_pro": boolean,
"recurring_amount_huf": number | null,
"retreat_unlocked": boolean,
"role": Database["public"]['Enums']["user_role"],
"stripe_customer_id": string | null,
"stripe_subscription_id": string | null,
"subscription_status": Database["public"]['Enums']["subscription_status"],
"tier": Database["public"]['Enums']["membership_tier"],
"trial_ends_at": string | null,
"updated_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "profiles"
        isOneToOne: true
        isSetofReturn: false
      } },
"membership_trial_started":
{ Args: { "p_trial_end": string,"p_user": string }; Returns: {
              "billing_interval": Database["public"]['Enums']["billing_interval"] | null,
"bio": string | null,
"cancel_at_period_end": boolean,
"compass_answers": Json | null,
"compass_completed_at": string | null,
"compass_scores": Json | null,
"consultations_period_start": string | null,
"country": string | null,
"created_at": string,
"current_period_end": string | null,
"current_stage_label": string | null,
"display_name": string,
"email": string,
"email_token": string,
"first_name": string | null,
"free_consultations_remaining": number,
"free_messages_remaining": number,
"id": string,
"ip3_purchased": boolean,
"ip3_unlocked": boolean,
"ip3_unlocked_at": string | null,
"last_name": string | null,
"leaderboard_hidden": boolean,
"m2_purchased": boolean,
"m2_unlocked": boolean,
"m2_unlocked_at": string | null,
"membership_ended_at": string | null,
"membership_started_at": string | null,
"nickname": string | null,
"notify_admin_updates": boolean,
"onboarded_at": string | null,
"order_key": Database["public"]['Enums']["order_key"] | null,
"past_due_since": string | null,
"privat_kozlony_pro": boolean,
"recurring_amount_huf": number | null,
"retreat_unlocked": boolean,
"role": Database["public"]['Enums']["user_role"],
"stripe_customer_id": string | null,
"stripe_subscription_id": string | null,
"subscription_status": Database["public"]['Enums']["subscription_status"],
"tier": Database["public"]['Enums']["membership_tier"],
"trial_ends_at": string | null,
"updated_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "profiles"
        isOneToOne: true
        isSetofReturn: false
      } },
"my_character_card":
{ Args: { "p_user"?: string }; Returns: Json
                           },
"my_program":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"participation_score":
{ Args: { "p_user"?: string }; Returns: Json
                           },
"payment_offer_info":
{ Args: { "p_token": string }; Returns: Json
                           },
"program_installment_failed":
{ Args: { "p_subscription": string }; Returns: boolean
                           },
"program_installment_paid":
{ Args: { "p_subscription": string }; Returns: string
                           },
"program_payment_completed":
{ Args: { "p_customer": string,"p_offer_id": string,"p_plan": string,"p_subscription": string,"p_user_id": string }; Returns: string
                           },
"progression_status":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"public_open_evenings":
{ Args: Record<PropertyKey, never>; Returns: {
              "description": string,"donation_based": boolean,"ends_at": string,"id": string,"is_online": boolean,"location": string,"price_external_huf": number,"registration_open": boolean,"seats_left": number,"starts_at": string,"title": string
            }[]
                           },
"public_trainings":
{ Args: Record<PropertyKey, never>; Returns: {
              "description": string,"donation_based": boolean,"ends_at": string,"id": string,"is_online": boolean,"location": string,"price_external_huf": number,"registration_open": boolean,"seats_left": number,"starts_at": string,"title": string
            }[]
                           },
"purge_kind_message_phones":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"purge_old_applications":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"purge_old_business_inquiries":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"purge_registration_details":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"purge_unpaid_consultations":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"purge_unpaid_kind_messages":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"request_progression":
{ Args: { "p_note"?: string }; Returns: {
              "admin_note": string | null,
"consultation_at": string | null,
"created_at": string,
"decided_at": string | null,
"decided_by": string | null,
"id": string,
"note": string | null,
"status": Database["public"]['Enums']["progression_status"],
"target_stage": number,
"user_id": string
            }
                          SetofOptions: {
        from: "*"
        to: "progression_requests"
        isOneToOne: true
        isSetofReturn: false
      } },
"reserve_guest_seat":
{ Args: { "p_event_id": string,"p_guest_email": string,"p_guest_name": string }; Returns: {
              "attended_at": string | null,
"cancelled_at": string | null,
"companion_name": string | null,
"confirmation_sent_at": string | null,
"created_at": string,
"details_purged_at": string | null,
"event_id": string,
"form_forwarded_at": string | null,
"guest_email": string | null,
"guest_name": string | null,
"health_consent_at": string | null,
"hold_expires_at": string | null,
"id": string,
"is_member_seat": boolean,
"phone": string | null,
"price_huf": number,
"safety_note": string | null,
"seats": number,
"status": Database["public"]['Enums']["registration_status"],
"tier_at_booking": Database["public"]['Enums']["membership_tier"] | null,
"user_id": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "event_registrations"
        isOneToOne: true
        isSetofReturn: false
      } },
"reserve_open_evening":
{ Args: { "p_companion": string,"p_consent": boolean,"p_email": string,"p_event_id": string,"p_health": string,"p_name": string,"p_phone": string,"p_seats": number }; Returns: {
              "attended_at": string | null,
"cancelled_at": string | null,
"companion_name": string | null,
"confirmation_sent_at": string | null,
"created_at": string,
"details_purged_at": string | null,
"event_id": string,
"form_forwarded_at": string | null,
"guest_email": string | null,
"guest_name": string | null,
"health_consent_at": string | null,
"hold_expires_at": string | null,
"id": string,
"is_member_seat": boolean,
"phone": string | null,
"price_huf": number,
"safety_note": string | null,
"seats": number,
"status": Database["public"]['Enums']["registration_status"],
"tier_at_booking": Database["public"]['Enums']["membership_tier"] | null,
"user_id": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "event_registrations"
        isOneToOne: true
        isSetofReturn: false
      } },
"revenue_region_for":
{ Args: { "p_country": string }; Returns: Database["public"]['Enums']["revenue_region"]
                           },
"run_scheduled_tasks":
{ Args: { "p_now"?: string }; Returns: Json
                           },
"send_free_kind_message":
{ Args: { "p_message": string,"p_recipient_name": string,"p_recipient_phone": string }; Returns: {
              "amount_huf": number,
"anonymous": boolean,
"attempts": number,
"closed_at": string | null,
"confirm_expires_at": string | null,
"confirm_token_hash": string | null,
"confirmed_at": string | null,
"created_at": string,
"delivered_at": string | null,
"guest_email": string | null,
"guest_name": string | null,
"id": string,
"invoice_id": string | null,
"is_free": boolean,
"kind": Database["public"]['Enums']["kind_message_kind"],
"last_attempt_at": string | null,
"message": string,
"phone_purged_at": string | null,
"recipient_name": string,
"recipient_phone": string | null,
"sender_id": string | null,
"status": Database["public"]['Enums']["kind_message_status"]
            }
                          SetofOptions: {
        from: "*"
        to: "kind_messages"
        isOneToOne: true
        isSetofReturn: false
      } },
"set_kind_message_anonymous":
{ Args: { "p_anonymous": boolean,"p_message_id": string }; Returns: undefined
                           },
"set_registration_details":
{ Args: { "p_consent": boolean,"p_phone": string,"p_registration_id": string,"p_safety_note": string }; Returns: undefined
                           },
"stage_progress":
{ Args: { "p_stage": number }; Returns: Json
                           },
"submit_application":
{ Args: { "p_email": string,"p_full_name": string,"p_health_consent": boolean,"p_invest_energy": string,"p_invest_money": string,"p_invest_time": string,"p_phone": string,"p_pillars": Json,"p_privacy_consent": boolean,"p_problem": string,"p_severity": number,"p_start_when": Database["public"]['Enums']["application_start"],"p_urgency": number }; Returns: {
              "admin_note": string | null,
"answers": Json | null,
"created_at": string,
"email": string,
"full_name": string,
"health_consent_at": string,
"health_consent_version": string,
"heard_from": string | null,
"id": string,
"invest_energy": string | null,
"invest_money": string | null,
"invest_time": string | null,
"phone": string | null,
"pillars": Json | null,
"privacy_consent_at": string,
"problem": string | null,
"qualified": boolean | null,
"questionnaire_version": number,
"severity": number | null,
"start_score": number | null,
"start_when": Database["public"]['Enums']["application_start"] | null,
"status": Database["public"]['Enums']["application_status"],
"token": string,
"urgency": number | null,
"utm_source": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "applications"
        isOneToOne: true
        isSetofReturn: false
      } },
"submit_application_v2":
{ Args: { "p_answers": Json,"p_email": string,"p_full_name": string,"p_health_consent": boolean,"p_phone": string,"p_privacy_consent": boolean,"p_problem": string }; Returns: {
              "admin_note": string | null,
"answers": Json | null,
"created_at": string,
"email": string,
"full_name": string,
"health_consent_at": string,
"health_consent_version": string,
"heard_from": string | null,
"id": string,
"invest_energy": string | null,
"invest_money": string | null,
"invest_time": string | null,
"phone": string | null,
"pillars": Json | null,
"privacy_consent_at": string,
"problem": string | null,
"qualified": boolean | null,
"questionnaire_version": number,
"severity": number | null,
"start_score": number | null,
"start_when": Database["public"]['Enums']["application_start"] | null,
"status": Database["public"]['Enums']["application_status"],
"token": string,
"urgency": number | null,
"utm_source": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "applications"
        isOneToOne: true
        isSetofReturn: false
      } },
"submit_application_v4":
{ Args: { "p_answers": Json,"p_email": string,"p_full_name": string,"p_health_consent": boolean,"p_phone": string,"p_privacy_consent": boolean,"p_problem": string }; Returns: {
              "admin_note": string | null,
"answers": Json | null,
"created_at": string,
"email": string,
"full_name": string,
"health_consent_at": string,
"health_consent_version": string,
"heard_from": string | null,
"id": string,
"invest_energy": string | null,
"invest_money": string | null,
"invest_time": string | null,
"phone": string | null,
"pillars": Json | null,
"privacy_consent_at": string,
"problem": string | null,
"qualified": boolean | null,
"questionnaire_version": number,
"severity": number | null,
"start_score": number | null,
"start_when": Database["public"]['Enums']["application_start"] | null,
"status": Database["public"]['Enums']["application_status"],
"token": string,
"urgency": number | null,
"utm_source": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "applications"
        isOneToOne: true
        isSetofReturn: false
      } },
"submit_business_inquiry":
{ Args: { "p_budget": string,"p_company_name": string,"p_company_size": number,"p_contact_name": string,"p_contact_role": string,"p_email": string,"p_formats": (string)[],"p_goal": string,"p_hq_city": string,"p_locations": (string)[],"p_participants": number,"p_phone": string,"p_privacy_consent": boolean,"p_timing": string }; Returns: {
              "admin_note": string | null,
"budget": string | null,
"company_name": string,
"company_size": number,
"contact_name": string,
"contact_role": string | null,
"created_at": string,
"email": string,
"formats": (string)[],
"goal": string,
"hq_city": string,
"id": string,
"locations": (string)[],
"participants": number | null,
"phone": string | null,
"privacy_consent_at": string,
"status": Database["public"]['Enums']["business_inquiry_status"],
"timing": string
            }
                          SetofOptions: {
        from: "*"
        to: "business_inquiries"
        isOneToOne: true
        isSetofReturn: false
      } },
"submit_compass":
{ Args: { "p_answers": Json,"p_tiebreak"?: Database["public"]['Enums']["order_key"] }; Returns: Database["public"]['Enums']["order_key"]
                           },
"submit_consultation_request":
{ Args: { "p_consent": boolean,"p_email": string,"p_full_name": string,"p_phone": string,"p_problem": string }; Returns: {
              "admin_note": string | null,
"answers": Json | null,
"created_at": string,
"email": string,
"full_name": string,
"health_consent_at": string,
"health_consent_version": string,
"heard_from": string | null,
"id": string,
"invest_energy": string | null,
"invest_money": string | null,
"invest_time": string | null,
"phone": string | null,
"pillars": Json | null,
"privacy_consent_at": string,
"problem": string | null,
"qualified": boolean | null,
"questionnaire_version": number,
"severity": number | null,
"start_score": number | null,
"start_when": Database["public"]['Enums']["application_start"] | null,
"status": Database["public"]['Enums']["application_status"],
"token": string,
"urgency": number | null,
"utm_source": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "applications"
        isOneToOne: true
        isSetofReturn: false
      } },
"submit_kind_message":
{ Args: { "p_guest_email"?: string,"p_guest_name"?: string,"p_message": string,"p_recipient_name": string,"p_recipient_phone": string,"p_sender"?: string }; Returns: {
              "confirm_token": string,"message_id": string,"status": string
            }[]
                           },
"submit_weekly_report":
{ Args: { "p_practice_days": number,"p_question": string,"p_was_hard": string,"p_went_well": string }; Returns: {
              "admin_reply": string | null,
"created_at": string,
"enrollment_id": string,
"id": string,
"practice_days": number,
"question": string | null,
"replied_at": string | null,
"updated_at": string,
"was_hard": string | null,
"week_start": string,
"went_well": string | null
            }
                          SetofOptions: {
        from: "*"
        to: "weekly_reports"
        isOneToOne: true
        isSetofReturn: false
      } },
"superadmin_set_order":
{ Args: { "p_order": Database["public"]['Enums']["order_key"],"p_user": string }; Returns: {
              "billing_interval": Database["public"]['Enums']["billing_interval"] | null,
"bio": string | null,
"cancel_at_period_end": boolean,
"compass_answers": Json | null,
"compass_completed_at": string | null,
"compass_scores": Json | null,
"consultations_period_start": string | null,
"country": string | null,
"created_at": string,
"current_period_end": string | null,
"current_stage_label": string | null,
"display_name": string,
"email": string,
"email_token": string,
"first_name": string | null,
"free_consultations_remaining": number,
"free_messages_remaining": number,
"id": string,
"ip3_purchased": boolean,
"ip3_unlocked": boolean,
"ip3_unlocked_at": string | null,
"last_name": string | null,
"leaderboard_hidden": boolean,
"m2_purchased": boolean,
"m2_unlocked": boolean,
"m2_unlocked_at": string | null,
"membership_ended_at": string | null,
"membership_started_at": string | null,
"nickname": string | null,
"notify_admin_updates": boolean,
"onboarded_at": string | null,
"order_key": Database["public"]['Enums']["order_key"] | null,
"past_due_since": string | null,
"privat_kozlony_pro": boolean,
"recurring_amount_huf": number | null,
"retreat_unlocked": boolean,
"role": Database["public"]['Enums']["user_role"],
"stripe_customer_id": string | null,
"stripe_subscription_id": string | null,
"subscription_status": Database["public"]['Enums']["subscription_status"],
"tier": Database["public"]['Enums']["membership_tier"],
"trial_ends_at": string | null,
"updated_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "profiles"
        isOneToOne: true
        isSetofReturn: false
      } },
"record_asana_plan_request":
{ Args: { "p_consent": boolean,"p_email": string,"p_first_name": string,"p_intro": boolean,"p_plan_code": string }; Returns: undefined
                           },
"record_compass_request":
{ Args: { "p_consent": boolean,"p_email": string,"p_first_name": string,"p_intro": boolean,"p_remind_code"?: string | null }; Returns: undefined
                           },
"followup_recipient_count":
{ Args: { "p_only_finished": boolean,"p_tag"?: string | null }; Returns: number
                           },
"claim_followup_recipients":
{ Args: { "p_letter": string,"p_limit": number }; Returns: { "subscriber_id": string,"email": string,"first_name": string,"unsubscribe_token": string }[]
                           },
"claim_intro_confirm_reminders":
{ Args: { "p_limit": number }; Returns: { "id": string,"email": string,"first_name": string,"confirm_token": string,"unsubscribe_token": string,"reminder": number }[]
                           },
"unclaim_intro_confirm_reminder":
{ Args: { "p_id": string,"p_reminder": number }; Returns: undefined
                           },
"intro_cron_token_ok":
{ Args: { "p_token": string }; Returns: boolean
                           },
"claim_compass_reminders":
{ Args: { "p_limit": number }; Returns: { "code": string,"email": string,"first_name": string }[]
                           },
"subscribe_intro":
{ Args: { "p_consent": boolean,"p_email": string,"p_first_name": string,"p_marketing"?: boolean,"p_source": string,"p_intro"?: boolean }; Returns: Json
                           },
"confirm_intro":
{ Args: { "p_time_zone"?: string; "p_token": string; "p_sos_version"?: number }; Returns: Json
                           },
"claim_intro_due":
{ Args: { "p_horizon": string,"p_limit": number }; Returns: { "email": string,"first_name": string,"id": string,"step": number,"unsubscribe_token": string,"sos_version": number }[]
                           },
"log_emails":
{ Args: { "p_rows": Json }; Returns: undefined
                           },
"record_resend_event":
{ Args: { "p_event_id": string,"p_resend_id": string,"p_type": string,"p_at": string,"p_link": string,"p_detail": string,"p_to": string,"p_subject": string,"p_category": string,"p_intro": boolean,"p_stop": boolean }; Returns: boolean
                           },
"record_email_event":
{ Args: { "p_at": string,"p_link": string,"p_resend_id": string,"p_type": string,"p_to": string,"p_subject": string,"p_category": string }; Returns: undefined
                           },
"record_page_view":
{ Args: { "p_id": string,"p_visitor": string,"p_path": string,"p_title": string | null,"p_ref_host": string | null,"p_ref_path": string | null,"p_utm_source": string | null,"p_utm_medium": string | null,"p_utm_campaign": string | null,"p_country": string | null,"p_device": string | null,"p_browser": string | null,"p_os": string | null }; Returns: undefined
                           },
"record_page_engagement":
{ Args: { "p_id": string,"p_visitor": string,"p_duration_ms": number,"p_scroll": number }; Returns: undefined
                           },
"record_site_event":
{ Args: { "p_visitor": string,"p_path": string,"p_name": string,"p_label": string | null,"p_value": number | null }; Returns: undefined
                           },
"admin_site_stats":
{ Args: { "p_from": string,"p_to": string,"p_path"?: string | null,"p_prefix"?: string | null }; Returns: Json
                           },
"admin_site_live":
{ Args: never; Returns: Json
                           },
"purge_site_stats":
{ Args: never; Returns: undefined
                           },
"record_intro_email_event":
{ Args: { "p_at": string,"p_link": string,"p_resend_id": string,"p_type": string,"p_stop"?: boolean }; Returns: undefined
                           },
"intro_retry":
{ Args: { "p_id": string,"p_step": number }; Returns: undefined
                           },
"unsubscribe_intro":
{ Args: { "p_token": string }; Returns: boolean
                           },
"unsubscribe_by_token":
{ Args: { "p_token": string }; Returns: boolean
                           },
"subscribe_open_evening_waitlist":
{ Args: { "p_consent": boolean,"p_email": string,"p_first_name": string,"p_source": string }; Returns: Json
                           },
"unsubscribe_open_evening_waitlist":
{ Args: { "p_token": string }; Returns: boolean
                           },
"claim_open_evening_waitlist":
{ Args: { "p_event": string }; Returns: { "email": string,"first_name": string,"unsubscribe_token": string }[]
                           },
"confirm_open_evening_waitlist":
{ Args: { "p_token": string }; Returns: Json
                           },
"tag_subscriber":
{ Args: { "p_subscriber": string,"p_tag": string,"p_via"?: string }; Returns: boolean
                           },
"tag_subscriber_by_email":
{ Args: { "p_email": string,"p_tag": string,"p_via"?: string }; Returns: boolean
                           },
"arm_grant_consent":
{ Args: { "p_subscriber": string,"p_source": string }; Returns: boolean
                           },
"arm_subscriber":
{ Args: { "p_subscriber": string }; Returns: { "id": string,"email": string,"first_name": string,"unsubscribe_token": string,"reachable": boolean,"consented": boolean,"in_main": boolean,"time_zone": string | null }[]
                           },
"arm_enroll":
{ Args: { "p_subscriber": string,"p_sequence": string,"p_trigger"?: string,"p_context"?: Json,"p_delay"?: string }; Returns: boolean
                           },
"arm_stop":
{ Args: { "p_subscriber": string,"p_sequence": string }; Returns: boolean
                           },
"claim_sequence_due":
{ Args: { "p_limit": number }; Returns: { "enrollment_id": string,"subscriber_id": string,"sequence": string,"step": number,"context": Json,"email": string,"first_name": string,"unsubscribe_token": string }[]
                           },
"arm_advance":
{ Args: { "p_enrollment": string,"p_sent": boolean,"p_resend_id"?: string,"p_next_delay"?: string }; Returns: undefined
                           },
"arm_record_click":
{ Args: { "p_subscriber": string,"p_link": string,"p_letter": string,"p_suspect"?: boolean }; Returns: boolean
                           },
"arm_enroll_reengagement":
{ Args: { "p_limit"?: number }; Returns: number
                           },
"arm_mark_inactive":
{ Args: never; Returns: number
                           },
"arm_add_customer":
{ Args: { "p_email": string,"p_first_name": string,"p_source": string,"p_tag": string }; Returns: boolean
                           },
"arm_enroll_sub_sos":
{ Args: { "p_limit"?: number }; Returns: number
                           },
"arm_start_event_invite":
{ Args: { "p_event": string }; Returns: number
                           },
"arm_overview":
{ Args: never; Returns: Json
                           },
"arm_customer_registered":
{ Args: { "p_email": string,"p_event": string }; Returns: number
                           },
"claim_event_customer_letters":
{ Args: { "p_kind": string,"p_limit": number }; Returns: { "registration_id": string,"email": string,"first_name": string,"guest_name": string | null,"seats": number,"event_id": string,"event_kind": string,"title": string,"description": string | null,"starts_at": string,"ends_at": string | null,"location": string | null,"is_online": boolean }[]
                           },
"release_event_customer_letter":
{ Args: { "p_registration": string,"p_kind": string }; Returns: undefined
                           },
"arm_enroll_after_event":
{ Args: { "p_email": string,"p_event": string,"p_kind": string }; Returns: boolean
                           },
"arm_enroll_upaya":
{ Args: { "p_limit"?: number }; Returns: number
                           },
"arm_start_profiling":
{ Args: never; Returns: number
                           },
"arm_profiling_count":
{ Args: never; Returns: number
                           },
"event_feedback_context":
{ Args: { "p_registration": string }; Returns: { "event_kind": string,"title": string,"starts_at": string,"first_name": string,"overall": number | null,"practice": number | null,"recommend": number | null,"liked": string | null,"improve": string | null,"testimonial": string | null,"submitted_at": string | null }[]
                           },
"submit_event_feedback":
{ Args: { "p_registration": string,"p_overall": number,"p_practice": number,"p_recommend": number,"p_liked": string,"p_improve": string,"p_testimonial": string }; Returns: boolean
                           },
"purge_event_feedback":
{ Args: never; Returns: undefined
                           },
"rate_limit_hit":
{ Args: { "p_bucket": string,"p_key": string,"p_limit": number,"p_window_seconds": number }; Returns: boolean
                           },
"purge_rate_limit_hits":
{ Args: never; Returns: undefined
                           },
"redact_stripe_event":
{ Args: { "p_id": string }; Returns: undefined
                           },
"registration_refunded":
{ Args: { "p_registration_id": string }; Returns: boolean
                           },
"record_csp_report":
{ Args: { "p_directive": string; "p_blocked": string; "p_page": string; "p_disposition": string }; Returns: undefined
                           },
"record_app_error":
{ Args: { "p_route": string; "p_message": string; "p_kind"?: string }; Returns: undefined
                           },
"ops_heartbeat":
{ Args: { "p_name": string; "p_max_gap": unknown }; Returns: undefined
                           },
"claim_ops_alerts":
{ Args: { "p_email_daily_limit"?: number }; Returns: Json
                           },
"ops_usage":
{ Args: never; Returns: Json
                           },
"purge_app_errors":
{ Args: never; Returns: undefined
                           },
"ops_daily_report":
{ Args: never; Returns: Json
                           },
"mark_notifications_emailed":
{ Args: { "p_ids": string[] }; Returns: undefined
                           },
"admin_export_person":
{ Args: { "p_email": string }; Returns: Json
                           },
"admin_forget_person":
{ Args: { "p_email": string }; Returns: Json
                           },
"release_registration_hold":
{ Args: { "p_registration_id": string }; Returns: boolean
                           },
"claim_stripe_event":
{ Args: { "p_id": string,"p_type": string,"p_payload": Json }; Returns: string
                           },
"finish_stripe_event":
{ Args: { "p_id": string,"p_error": string | null }; Returns: undefined
                           }
          }
          Enums: {
            "application_start": "azonnal"|"egy_heten_belul"|"egy_honapon_belul"|"kesobb"|"nem_tudom","application_status": "uj"|"foglalt"|"konzultalt"|"resztvevo"|"nem_lett"|"archiv","billing_interval": "month"|"year","business_inquiry_status": "uj"|"folyamatban"|"ajanlat_kiment"|"megnyert"|"nem_lett","consultation_status": "requested"|"scheduled"|"done"|"cancelled"|"pending_payment","enrollment_status": "aktiv"|"lezart","event_kind": "nyilt_est"|"gyakorlonap"|"elvonulas"|"online_meditacio"|"qa_elo"|"tura"|"kepzes","kind_message_kind": "standard"|"priority","kind_message_status": "queued"|"scheduled"|"delivered"|"rejected"|"pending_confirmation"|"followup"|"failed"|"pending_payment","lesson_kind": "video"|"audio"|"text","membership_tier": "none"|"tarsasagi"|"belso_kor","order_key": "tundek"|"kertorzok"|"torpok"|"vandorok"|"magusok","payment_offer_status": "kikuldve"|"fizetve"|"visszavonva","post_kind": "normal"|"penteki_kor","program_session_status": "tervezett"|"megtartott"|"elmaradt","progression_status": "requested"|"scheduled"|"approved"|"declined"|"cancelled","reaction_kind": "koszonom"|"hasonlot","registration_status": "pending_payment"|"confirmed"|"cancelled","revenue_region": "HU"|"EU"|"NON_EU","subscription_status": "none"|"trialing"|"active"|"past_due"|"canceled"|"unpaid"|"incomplete"|"incomplete_expired"|"paused","user_role": "member"|"admin"|"superadmin","xp_source": "lesson"|"ritual"|"knowledge"|"journal"|"kozlony"|"post"|"answer"|"helpful_received"|"friday_circle"|"online_meditation"|"event_attendance"|"hike"|"kind_message"|"stage"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            "application_start": ["azonnal", "egy_heten_belul", "egy_honapon_belul", "kesobb", "nem_tudom"],"application_status": ["uj", "foglalt", "konzultalt", "resztvevo", "nem_lett", "archiv"],"billing_interval": ["month", "year"],"business_inquiry_status": ["uj", "folyamatban", "ajanlat_kiment", "megnyert", "nem_lett"],"consultation_status": ["requested", "scheduled", "done", "cancelled", "pending_payment"],"enrollment_status": ["aktiv", "lezart"],"event_kind": ["nyilt_est", "gyakorlonap", "elvonulas", "online_meditacio", "qa_elo", "tura", "kepzes"],"kind_message_kind": ["standard", "priority"],"kind_message_status": ["queued", "scheduled", "delivered", "rejected", "pending_confirmation", "followup", "failed", "pending_payment"],"lesson_kind": ["video", "audio", "text"],"membership_tier": ["none", "tarsasagi", "belso_kor"],"order_key": ["tundek", "kertorzok", "torpok", "vandorok", "magusok"],"payment_offer_status": ["kikuldve", "fizetve", "visszavonva"],"post_kind": ["normal", "penteki_kor"],"program_session_status": ["tervezett", "megtartott", "elmaradt"],"progression_status": ["requested", "scheduled", "approved", "declined", "cancelled"],"reaction_kind": ["koszonom", "hasonlot"],"registration_status": ["pending_payment", "confirmed", "cancelled"],"revenue_region": ["HU", "EU", "NON_EU"],"subscription_status": ["none", "trialing", "active", "past_due", "canceled", "unpaid", "incomplete", "incomplete_expired", "paused"],"user_role": ["member", "admin", "superadmin"],"xp_source": ["lesson", "ritual", "knowledge", "journal", "kozlony", "post", "answer", "helpful_received", "friday_circle", "online_meditation", "event_attendance", "hike", "kind_message", "stage"]
          }
        }
} as const
