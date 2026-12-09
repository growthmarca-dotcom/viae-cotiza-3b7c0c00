export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      agency_networks: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      agents: {
        Row: {
          access_status: Database["public"]["Enums"]["agent_access_status"]
          auto_receive_leads: boolean
          availability: Database["public"]["Enums"]["agent_availability"]
          available_for_assignment: boolean
          city: string | null
          commission_currency: string
          commission_type: Database["public"]["Enums"]["commission_type"] | null
          commission_value: number | null
          company: string | null
          country: string | null
          created_at: string
          created_by: string
          email: string | null
          first_name: string
          id: string
          invitation_expires_at: string | null
          invitation_status:
            | Database["public"]["Enums"]["invitation_status"]
            | null
          invited_at: string | null
          invited_by: string | null
          invited_email: string | null
          languages: string[]
          last_name: string | null
          linked_at: string | null
          linked_by: string | null
          main_zone: string | null
          max_active_clients: number | null
          max_open_opportunities: number | null
          notes: string | null
          person_id: string | null
          priority: number
          settlement_authorized: boolean
          specialties: string[]
          state: string | null
          status: Database["public"]["Enums"]["agent_status"]
          updated_at: string
          user_id: string | null
          wa_extension: string | null
          wa_number: string | null
          wa_status: Database["public"]["Enums"]["agent_wa_status"]
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          access_status?: Database["public"]["Enums"]["agent_access_status"]
          auto_receive_leads?: boolean
          availability?: Database["public"]["Enums"]["agent_availability"]
          available_for_assignment?: boolean
          city?: string | null
          commission_currency?: string
          commission_type?:
            | Database["public"]["Enums"]["commission_type"]
            | null
          commission_value?: number | null
          company?: string | null
          country?: string | null
          created_at?: string
          created_by?: string
          email?: string | null
          first_name: string
          id?: string
          invitation_expires_at?: string | null
          invitation_status?:
            | Database["public"]["Enums"]["invitation_status"]
            | null
          invited_at?: string | null
          invited_by?: string | null
          invited_email?: string | null
          languages?: string[]
          last_name?: string | null
          linked_at?: string | null
          linked_by?: string | null
          main_zone?: string | null
          max_active_clients?: number | null
          max_open_opportunities?: number | null
          notes?: string | null
          person_id?: string | null
          priority?: number
          settlement_authorized?: boolean
          specialties?: string[]
          state?: string | null
          status?: Database["public"]["Enums"]["agent_status"]
          updated_at?: string
          user_id?: string | null
          wa_extension?: string | null
          wa_number?: string | null
          wa_status?: Database["public"]["Enums"]["agent_wa_status"]
          whatsapp?: string | null
        }
        Update: {
          access_status?: Database["public"]["Enums"]["agent_access_status"]
          auto_receive_leads?: boolean
          availability?: Database["public"]["Enums"]["agent_availability"]
          available_for_assignment?: boolean
          city?: string | null
          commission_currency?: string
          commission_type?:
            | Database["public"]["Enums"]["commission_type"]
            | null
          commission_value?: number | null
          company?: string | null
          country?: string | null
          created_at?: string
          created_by?: string
          email?: string | null
          first_name?: string
          id?: string
          invitation_expires_at?: string | null
          invitation_status?:
            | Database["public"]["Enums"]["invitation_status"]
            | null
          invited_at?: string | null
          invited_by?: string | null
          invited_email?: string | null
          languages?: string[]
          last_name?: string | null
          linked_at?: string | null
          linked_by?: string | null
          main_zone?: string | null
          max_active_clients?: number | null
          max_open_opportunities?: number | null
          notes?: string | null
          person_id?: string | null
          priority?: number
          settlement_authorized?: boolean
          specialties?: string[]
          state?: string | null
          status?: Database["public"]["Enums"]["agent_status"]
          updated_at?: string
          user_id?: string | null
          wa_extension?: string | null
          wa_number?: string | null
          wa_status?: Database["public"]["Enums"]["agent_wa_status"]
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agents_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_history: {
        Row: {
          action: string
          actor_id: string | null
          agreement_id: string
          changes: NonNullable<Json>
          comment: string | null
          created_at: string
          from_status: Database["public"]["Enums"]["agreement_status"] | null
          id: string
          owner_id: string
          rule_id: string | null
          to_status: Database["public"]["Enums"]["agreement_status"] | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          agreement_id: string
          changes?: NonNullable<Json>
          comment?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["agreement_status"] | null
          id?: string
          owner_id: string
          rule_id?: string | null
          to_status?: Database["public"]["Enums"]["agreement_status"] | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          agreement_id?: string
          changes?: NonNullable<Json>
          comment?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["agreement_status"] | null
          id?: string
          owner_id?: string
          rule_id?: string | null
          to_status?: Database["public"]["Enums"]["agreement_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "agreement_history_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "commercial_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_history_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "agreement_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_rules: {
        Row: {
          agreement_id: string
          base: Database["public"]["Enums"]["agreement_base"]
          calc_type: Database["public"]["Enums"]["commission_type"]
          city: string | null
          country: string | null
          created_at: string
          currency: string
          excludes_extras: boolean
          excludes_taxes: boolean
          id: string
          label: string | null
          max_amount: number | null
          min_amount: number | null
          notes: string | null
          priority: number
          provider_type: Database["public"]["Enums"]["provider_type"] | null
          scope: Database["public"]["Enums"]["agreement_scope"]
          service_kind:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          state: string | null
          status: Database["public"]["Enums"]["record_status"]
          transport_service_type:
            | Database["public"]["Enums"]["transport_service_type"]
            | null
          updated_at: string
          user_id: string
          valid_from: string | null
          valid_until: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          agreement_id: string
          base?: Database["public"]["Enums"]["agreement_base"]
          calc_type?: Database["public"]["Enums"]["commission_type"]
          city?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          excludes_extras?: boolean
          excludes_taxes?: boolean
          id?: string
          label?: string | null
          max_amount?: number | null
          min_amount?: number | null
          notes?: string | null
          priority?: number
          provider_type?: Database["public"]["Enums"]["provider_type"] | null
          scope?: Database["public"]["Enums"]["agreement_scope"]
          service_kind?:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          state?: string | null
          status?: Database["public"]["Enums"]["record_status"]
          transport_service_type?:
            | Database["public"]["Enums"]["transport_service_type"]
            | null
          updated_at?: string
          user_id: string
          valid_from?: string | null
          valid_until?: string | null
          value?: number
        }
        Update: {
          agreement_id?: string
          base?: Database["public"]["Enums"]["agreement_base"]
          calc_type?: Database["public"]["Enums"]["commission_type"]
          city?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          excludes_extras?: boolean
          excludes_taxes?: boolean
          id?: string
          label?: string | null
          max_amount?: number | null
          min_amount?: number | null
          notes?: string | null
          priority?: number
          provider_type?: Database["public"]["Enums"]["provider_type"] | null
          scope?: Database["public"]["Enums"]["agreement_scope"]
          service_kind?:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          state?: string | null
          status?: Database["public"]["Enums"]["record_status"]
          transport_service_type?:
            | Database["public"]["Enums"]["transport_service_type"]
            | null
          updated_at?: string
          user_id?: string
          valid_from?: string | null
          valid_until?: string | null
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "agreement_rules_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "commercial_agreements"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          entity: string
          entity_id: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity: string
          entity_id?: string | null
          id?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity?: string
          entity_id?: string | null
          id?: string
        }
        Relationships: []
      }
      availability_cache: {
        Row: {
          availability_result: NonNullable<Json>
          created_at: string
          expires_at: string | null
          id: string
          query_hash: string
          service_id: string | null
          source_id: string | null
        }
        ComputedFields: never
        Insert: {
          availability_result?: NonNullable<Json>
          created_at?: string
          expires_at?: string | null
          id?: string
          query_hash: string
          service_id?: string | null
          source_id?: string | null
        }
        Update: {
          availability_result?: NonNullable<Json>
          created_at?: string
          expires_at?: string | null
          id?: string
          query_hash?: string
          service_id?: string | null
          source_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "availability_cache_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "availability_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      availability_policies: {
        Row: {
          cache_minutes: number
          created_at: string
          enabled: boolean
          fallback_manual: boolean
          id: string
          organization_id: string | null
          owner_id: string
          policy_name: string
          priority_order: NonNullable<Json>
          service_kind:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cache_minutes?: number
          created_at?: string
          enabled?: boolean
          fallback_manual?: boolean
          id?: string
          organization_id?: string | null
          owner_id: string
          policy_name: string
          priority_order?: NonNullable<Json>
          service_kind?:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          updated_at?: string
        }
        Update: {
          cache_minutes?: number
          created_at?: string
          enabled?: boolean
          fallback_manual?: boolean
          id?: string
          organization_id?: string | null
          owner_id?: string
          policy_name?: string
          priority_order?: NonNullable<Json>
          service_kind?:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "availability_policies_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      availability_requests: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          owner_id: string | null
          request_type: Database["public"]["Enums"]["availability_request_type"]
          response_time: number | null
          service_id: string | null
          source_id: string | null
          status: Database["public"]["Enums"]["availability_request_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          owner_id?: string | null
          request_type?: Database["public"]["Enums"]["availability_request_type"]
          response_time?: number | null
          service_id?: string | null
          source_id?: string | null
          status?: Database["public"]["Enums"]["availability_request_status"]
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          owner_id?: string | null
          request_type?: Database["public"]["Enums"]["availability_request_type"]
          response_time?: number | null
          service_id?: string | null
          source_id?: string | null
          status?: Database["public"]["Enums"]["availability_request_status"]
        }
        Relationships: [
          {
            foreignKeyName: "availability_requests_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "availability_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      availability_sources: {
        Row: {
          configuration: NonNullable<Json>
          created_at: string
          enabled: boolean
          id: string
          organization_id: string | null
          owner_id: string
          priority: number
          product_id: string | null
          product_variant_id: string | null
          provider_id: string | null
          source_name: string
          source_type: Database["public"]["Enums"]["availability_source_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          configuration?: NonNullable<Json>
          created_at?: string
          enabled?: boolean
          id?: string
          organization_id?: string | null
          owner_id: string
          priority?: number
          product_id?: string | null
          product_variant_id?: string | null
          provider_id?: string | null
          source_name: string
          source_type?: Database["public"]["Enums"]["availability_source_type"]
          updated_at?: string
        }
        Update: {
          configuration?: NonNullable<Json>
          created_at?: string
          enabled?: boolean
          id?: string
          organization_id?: string | null
          owner_id?: string
          priority?: number
          product_id?: string | null
          product_variant_id?: string | null
          provider_id?: string | null
          source_name?: string
          source_type?: Database["public"]["Enums"]["availability_source_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "availability_sources_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_sources_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_sources_product_variant_id_fkey"
            columns: ["product_variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_sources_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_checklist_items: {
        Row: {
          booking_id: string
          code: string
          completed_at: string | null
          created_at: string
          id: string
          is_critical: boolean
          label: string
          notes: string | null
          sort_order: number
          status: Database["public"]["Enums"]["checklist_item_status"]
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          code: string
          completed_at?: string | null
          created_at?: string
          id?: string
          is_critical?: boolean
          label: string
          notes?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["checklist_item_status"]
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          booking_id?: string
          code?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          is_critical?: boolean
          label?: string
          notes?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["checklist_item_status"]
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_checklist_items_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_documents: {
        Row: {
          booking_id: string
          created_at: string
          file_path: string | null
          id: string
          kind: Database["public"]["Enums"]["booking_document_kind"]
          notes: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          created_at?: string
          file_path?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["booking_document_kind"]
          notes?: string | null
          title: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          file_path?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["booking_document_kind"]
          notes?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_documents_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_incidents: {
        Row: {
          booking_id: string
          category: Database["public"]["Enums"]["incident_category"]
          created_at: string
          description: string
          id: string
          priority: Database["public"]["Enums"]["incident_priority"]
          reported_by: string | null
          resolution: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: Database["public"]["Enums"]["incident_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          category?: Database["public"]["Enums"]["incident_category"]
          created_at?: string
          description: string
          id?: string
          priority?: Database["public"]["Enums"]["incident_priority"]
          reported_by?: string | null
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["incident_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          booking_id?: string
          category?: Database["public"]["Enums"]["incident_category"]
          created_at?: string
          description?: string
          id?: string
          priority?: Database["public"]["Enums"]["incident_priority"]
          reported_by?: string | null
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["incident_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_incidents_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_passengers: {
        Row: {
          birth_date: string | null
          booking_id: string
          created_at: string
          document_number: string | null
          document_type: string | null
          email: string | null
          first_name: string
          id: string
          is_lead_passenger: boolean
          last_name: string
          nationality: string | null
          notes: string | null
          passenger_type: Database["public"]["Enums"]["passenger_type"]
          person_id: string | null
          phone: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          relationship_to_lead_passenger: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          birth_date?: string | null
          booking_id: string
          created_at?: string
          document_number?: string | null
          document_type?: string | null
          email?: string | null
          first_name: string
          id?: string
          is_lead_passenger?: boolean
          last_name: string
          nationality?: string | null
          notes?: string | null
          passenger_type?: Database["public"]["Enums"]["passenger_type"]
          person_id?: string | null
          phone?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          relationship_to_lead_passenger?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          birth_date?: string | null
          booking_id?: string
          created_at?: string
          document_number?: string | null
          document_type?: string | null
          email?: string | null
          first_name?: string
          id?: string
          is_lead_passenger?: boolean
          last_name?: string
          nationality?: string | null
          notes?: string | null
          passenger_type?: Database["public"]["Enums"]["passenger_type"]
          person_id?: string | null
          phone?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          relationship_to_lead_passenger?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_passengers_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_passengers_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_payments: {
        Row: {
          amount: number
          booking_id: string
          created_at: string
          currency: string
          due_date: string | null
          exchange_rate: number | null
          id: string
          kind: Database["public"]["Enums"]["booking_payment_kind"]
          method: string | null
          notes: string | null
          paid_at: string | null
          status: Database["public"]["Enums"]["booking_payment_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          booking_id: string
          created_at?: string
          currency?: string
          due_date?: string | null
          exchange_rate?: number | null
          id?: string
          kind?: Database["public"]["Enums"]["booking_payment_kind"]
          method?: string | null
          notes?: string | null
          paid_at?: string | null
          status?: Database["public"]["Enums"]["booking_payment_status"]
          updated_at?: string
          user_id?: string
        }
        Update: {
          amount?: number
          booking_id?: string
          created_at?: string
          currency?: string
          due_date?: string | null
          exchange_rate?: number | null
          id?: string
          kind?: Database["public"]["Enums"]["booking_payment_kind"]
          method?: string | null
          notes?: string | null
          paid_at?: string | null
          status?: Database["public"]["Enums"]["booking_payment_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_payments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_resources: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          booking_id: string
          created_at: string
          id: string
          notes: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          resource_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          booking_id: string
          created_at?: string
          id?: string
          notes?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          resource_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          booking_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          resource_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_resources_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_resources_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_service_economics: {
        Row: {
          booking_id: string
          booking_service_id: string
          cost_amount: number | null
          cost_currency: string
          created_at: string
          discount_amount: number
          exchange_rate: number | null
          exchange_rate_date: string | null
          exchange_rate_source: Database["public"]["Enums"]["rate_source"]
          extras_amount: number
          gross_sale_amount: number | null
          id: string
          margin_amount: number | null
          net_sale_amount: number | null
          notes: string | null
          organization_id: string | null
          provider_id: string | null
          sale_currency: string
          taxes_amount: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          booking_service_id: string
          cost_amount?: number | null
          cost_currency?: string
          created_at?: string
          discount_amount?: number
          exchange_rate?: number | null
          exchange_rate_date?: string | null
          exchange_rate_source?: Database["public"]["Enums"]["rate_source"]
          extras_amount?: number
          gross_sale_amount?: number | null
          id?: string
          margin_amount?: never
          net_sale_amount?: never
          notes?: string | null
          organization_id?: string | null
          provider_id?: string | null
          sale_currency?: string
          taxes_amount?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          booking_id?: string
          booking_service_id?: string
          cost_amount?: number | null
          cost_currency?: string
          created_at?: string
          discount_amount?: number
          exchange_rate?: number | null
          exchange_rate_date?: string | null
          exchange_rate_source?: Database["public"]["Enums"]["rate_source"]
          extras_amount?: number
          gross_sale_amount?: number | null
          id?: string
          margin_amount?: never
          net_sale_amount?: never
          notes?: string | null
          organization_id?: string | null
          provider_id?: string | null
          sale_currency?: string
          taxes_amount?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_service_economics_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_service_economics_booking_service_id_fkey"
            columns: ["booking_service_id"]
            isOneToOne: true
            referencedRelation: "booking_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_service_economics_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_service_economics_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_services: {
        Row: {
          applied_exchange_rate: number | null
          applied_rate_date: string | null
          applied_rate_source: Database["public"]["Enums"]["rate_source"] | null
          booking_id: string
          company_id: string | null
          cost_amount: number | null
          cost_currency: string | null
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["booking_service_kind"]
          notes: string | null
          organization_id: string | null
          provider_id: string | null
          provider_name: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          resource_id: string | null
          responsible_user_id: string | null
          sale_amount: number | null
          sale_currency: string | null
          service_date: string | null
          status: Database["public"]["Enums"]["booking_operation_status"]
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          applied_exchange_rate?: number | null
          applied_rate_date?: string | null
          applied_rate_source?:
            | Database["public"]["Enums"]["rate_source"]
            | null
          booking_id: string
          company_id?: string | null
          cost_amount?: number | null
          cost_currency?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["booking_service_kind"]
          notes?: string | null
          organization_id?: string | null
          provider_id?: string | null
          provider_name?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          resource_id?: string | null
          responsible_user_id?: string | null
          sale_amount?: number | null
          sale_currency?: string | null
          service_date?: string | null
          status?: Database["public"]["Enums"]["booking_operation_status"]
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          applied_exchange_rate?: number | null
          applied_rate_date?: string | null
          applied_rate_source?:
            | Database["public"]["Enums"]["rate_source"]
            | null
          booking_id?: string
          company_id?: string | null
          cost_amount?: number | null
          cost_currency?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["booking_service_kind"]
          notes?: string | null
          organization_id?: string | null
          provider_id?: string | null
          provider_name?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          resource_id?: string | null
          responsible_user_id?: string | null
          sale_amount?: number | null
          sale_currency?: string | null
          service_date?: string | null
          status?: Database["public"]["Enums"]["booking_operation_status"]
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_services_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_services_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_services_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_services_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_services_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_status_history: {
        Row: {
          actor_id: string | null
          booking_id: string
          comment: string | null
          created_at: string
          from_status: Database["public"]["Enums"]["booking_status"] | null
          id: string
          owner_id: string
          to_status: Database["public"]["Enums"]["booking_status"]
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          booking_id: string
          comment?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["booking_status"] | null
          id?: string
          owner_id: string
          to_status: Database["public"]["Enums"]["booking_status"]
        }
        Update: {
          actor_id?: string | null
          booking_id?: string
          comment?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["booking_status"] | null
          id?: string
          owner_id?: string
          to_status?: Database["public"]["Enums"]["booking_status"]
        }
        Relationships: [
          {
            foreignKeyName: "booking_status_history_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_timeline: {
        Row: {
          actor: string | null
          actor_role: string | null
          booking_id: string
          created_at: string
          entity_id: string | null
          entity_type: string | null
          event_type: Database["public"]["Enums"]["booking_timeline_event"]
          id: string
          metadata: NonNullable<Json>
          visibility: Database["public"]["Enums"]["timeline_visibility"]
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          actor_role?: string | null
          booking_id: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type: Database["public"]["Enums"]["booking_timeline_event"]
          id?: string
          metadata?: NonNullable<Json>
          visibility?: Database["public"]["Enums"]["timeline_visibility"]
        }
        Update: {
          actor?: string | null
          actor_role?: string | null
          booking_id?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type?: Database["public"]["Enums"]["booking_timeline_event"]
          id?: string
          metadata?: NonNullable<Json>
          visibility?: Database["public"]["Enums"]["timeline_visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "booking_timeline_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          amount: number
          applied_exchange_rate: number | null
          applied_rate_date: string | null
          applied_rate_source: Database["public"]["Enums"]["rate_source"] | null
          assigned_agent_id: string | null
          booking_number: string | null
          client_id: string
          client_status: Database["public"]["Enums"]["client_trip_status"]
          cost_amount: number | null
          cost_currency: string | null
          created_at: string
          currency: string
          destination: string | null
          exchange_rate: number | null
          extras_amount: number | null
          id: string
          notes: string | null
          operation_status: Database["public"]["Enums"]["booking_operation_status"]
          operations_notes: string | null
          operations_owner_id: string | null
          operations_taken_at: string | null
          operations_updated_at: string | null
          opportunity_id: string | null
          organization_id: string
          provider_id: string | null
          provider_name: string | null
          provider_notes: string | null
          provider_reference: string | null
          quotation_id: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          sale_amount: number | null
          sale_currency: string | null
          smart_quote_id: string | null
          status: Database["public"]["Enums"]["booking_status"]
          taxes_amount: number | null
          tracking_enabled: boolean
          tracking_token: string
          travel_end: string | null
          travel_start: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          applied_exchange_rate?: number | null
          applied_rate_date?: string | null
          applied_rate_source?:
            | Database["public"]["Enums"]["rate_source"]
            | null
          assigned_agent_id?: string | null
          booking_number?: string | null
          client_id: string
          client_status?: Database["public"]["Enums"]["client_trip_status"]
          cost_amount?: number | null
          cost_currency?: string | null
          created_at?: string
          currency?: string
          destination?: string | null
          exchange_rate?: number | null
          extras_amount?: number | null
          id?: string
          notes?: string | null
          operation_status?: Database["public"]["Enums"]["booking_operation_status"]
          operations_notes?: string | null
          operations_owner_id?: string | null
          operations_taken_at?: string | null
          operations_updated_at?: string | null
          opportunity_id?: string | null
          organization_id: string
          provider_id?: string | null
          provider_name?: string | null
          provider_notes?: string | null
          provider_reference?: string | null
          quotation_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          sale_amount?: number | null
          sale_currency?: string | null
          smart_quote_id?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          taxes_amount?: number | null
          tracking_enabled?: boolean
          tracking_token?: string
          travel_end?: string | null
          travel_start?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          amount?: number
          applied_exchange_rate?: number | null
          applied_rate_date?: string | null
          applied_rate_source?:
            | Database["public"]["Enums"]["rate_source"]
            | null
          assigned_agent_id?: string | null
          booking_number?: string | null
          client_id?: string
          client_status?: Database["public"]["Enums"]["client_trip_status"]
          cost_amount?: number | null
          cost_currency?: string | null
          created_at?: string
          currency?: string
          destination?: string | null
          exchange_rate?: number | null
          extras_amount?: number | null
          id?: string
          notes?: string | null
          operation_status?: Database["public"]["Enums"]["booking_operation_status"]
          operations_notes?: string | null
          operations_owner_id?: string | null
          operations_taken_at?: string | null
          operations_updated_at?: string | null
          opportunity_id?: string | null
          organization_id?: string
          provider_id?: string | null
          provider_name?: string | null
          provider_notes?: string | null
          provider_reference?: string | null
          quotation_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          sale_amount?: number | null
          sale_currency?: string | null
          smart_quote_id?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          taxes_amount?: number | null
          tracking_enabled?: boolean
          tracking_token?: string
          travel_end?: string | null
          travel_start?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_assigned_agent_id_fkey"
            columns: ["assigned_agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "quotations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_smart_quote_id_fkey"
            columns: ["smart_quote_id"]
            isOneToOne: false
            referencedRelation: "smart_quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          city: string | null
          company: string | null
          country: string | null
          created_at: string
          destination: string | null
          email: string | null
          full_name: string
          id: string
          last_name: string | null
          notes: string | null
          opportunity_status: Database["public"]["Enums"]["opportunity_status"]
          organization_id: string | null
          pax_count: number | null
          person_id: string | null
          phone: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          travel_end: string | null
          travel_start: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          company?: string | null
          country?: string | null
          created_at?: string
          destination?: string | null
          email?: string | null
          full_name: string
          id?: string
          last_name?: string | null
          notes?: string | null
          opportunity_status?: Database["public"]["Enums"]["opportunity_status"]
          organization_id?: string | null
          pax_count?: number | null
          person_id?: string | null
          phone?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          travel_end?: string | null
          travel_start?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string | null
          company?: string | null
          country?: string | null
          created_at?: string
          destination?: string | null
          email?: string | null
          full_name?: string
          id?: string
          last_name?: string | null
          notes?: string | null
          opportunity_status?: Database["public"]["Enums"]["opportunity_status"]
          organization_id?: string | null
          pax_count?: number | null
          person_id?: string | null
          phone?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          travel_end?: string | null
          travel_start?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "clients_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clients_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
        ]
      }
      commercial_agreements: {
        Row: {
          agent_id: string | null
          agreement_type: Database["public"]["Enums"]["agreement_type"]
          auto_apply: boolean
          code: string | null
          commission_type: Database["public"]["Enums"]["commission_type"] | null
          commission_value: number | null
          created_at: string
          currency: string
          default_base: Database["public"]["Enums"]["agreement_base"]
          excludes_extras: boolean
          excludes_taxes: boolean
          id: string
          notes: string | null
          organization_id: string | null
          party_type: Database["public"]["Enums"]["agreement_party"] | null
          priority: number
          settlement_delay_days: number
          settlement_frequency: Database["public"]["Enums"]["settlement_frequency"]
          status: Database["public"]["Enums"]["agreement_status"]
          title: string | null
          updated_at: string
          user_id: string
          valid_from: string | null
          valid_until: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          agreement_type?: Database["public"]["Enums"]["agreement_type"]
          auto_apply?: boolean
          code?: string | null
          commission_type?:
            | Database["public"]["Enums"]["commission_type"]
            | null
          commission_value?: number | null
          created_at?: string
          currency?: string
          default_base?: Database["public"]["Enums"]["agreement_base"]
          excludes_extras?: boolean
          excludes_taxes?: boolean
          id?: string
          notes?: string | null
          organization_id?: string | null
          party_type?: Database["public"]["Enums"]["agreement_party"] | null
          priority?: number
          settlement_delay_days?: number
          settlement_frequency?: Database["public"]["Enums"]["settlement_frequency"]
          status?: Database["public"]["Enums"]["agreement_status"]
          title?: string | null
          updated_at?: string
          user_id?: string
          valid_from?: string | null
          valid_until?: string | null
          version?: number
        }
        Update: {
          agent_id?: string | null
          agreement_type?: Database["public"]["Enums"]["agreement_type"]
          auto_apply?: boolean
          code?: string | null
          commission_type?:
            | Database["public"]["Enums"]["commission_type"]
            | null
          commission_value?: number | null
          created_at?: string
          currency?: string
          default_base?: Database["public"]["Enums"]["agreement_base"]
          excludes_extras?: boolean
          excludes_taxes?: boolean
          id?: string
          notes?: string | null
          organization_id?: string | null
          party_type?: Database["public"]["Enums"]["agreement_party"] | null
          priority?: number
          settlement_delay_days?: number
          settlement_frequency?: Database["public"]["Enums"]["settlement_frequency"]
          status?: Database["public"]["Enums"]["agreement_status"]
          title?: string | null
          updated_at?: string
          user_id?: string
          valid_from?: string | null
          valid_until?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "commercial_agreements_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_agreements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_adjustment_applications: {
        Row: {
          adjustment_id: string
          amount_applied: number
          applied_at: string
          applied_by: string | null
          currency: string
          id: string
          settlement_id: string
        }
        ComputedFields: never
        Insert: {
          adjustment_id: string
          amount_applied: number
          applied_at?: string
          applied_by?: string | null
          currency: string
          id?: string
          settlement_id: string
        }
        Update: {
          adjustment_id?: string
          amount_applied?: number
          applied_at?: string
          applied_by?: string | null
          currency?: string
          id?: string
          settlement_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_adjustment_applications_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: false
            referencedRelation: "commission_adjustment_balances"
            referencedColumns: ["adjustment_id"]
          },
          {
            foreignKeyName: "commission_adjustment_applications_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: false
            referencedRelation: "commission_adjustments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_adjustment_applications_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "commission_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_adjustment_history: {
        Row: {
          action: string
          actor_id: string | null
          adjustment_id: string | null
          amount: number | null
          comment: string | null
          created_at: string
          currency: string | null
          from_status: string | null
          id: string
          settlement_id: string | null
          to_status: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          adjustment_id?: string | null
          amount?: number | null
          comment?: string | null
          created_at?: string
          currency?: string | null
          from_status?: string | null
          id?: string
          settlement_id?: string | null
          to_status?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          adjustment_id?: string | null
          amount?: number | null
          comment?: string | null
          created_at?: string
          currency?: string | null
          from_status?: string | null
          id?: string
          settlement_id?: string | null
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commission_adjustment_history_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: false
            referencedRelation: "commission_adjustment_balances"
            referencedColumns: ["adjustment_id"]
          },
          {
            foreignKeyName: "commission_adjustment_history_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: false
            referencedRelation: "commission_adjustments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_adjustment_history_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "commission_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_adjustments: {
        Row: {
          adjustment_type: string
          affects_payment: boolean
          amount: number
          approved_at: string | null
          approved_by: string | null
          beneficiary_id: string
          beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          commission_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          id: string
          idempotency_key: string | null
          notes: string | null
          organization_id: string | null
          reason: string
          rejection_reason: string | null
          settlement_id: string | null
          source_id: string | null
          source_type: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adjustment_type: string
          affects_payment?: boolean
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          beneficiary_id: string
          beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          commission_id?: string | null
          created_at?: string
          created_by?: string | null
          currency: string
          id?: string
          idempotency_key?: string | null
          notes?: string | null
          organization_id?: string | null
          reason: string
          rejection_reason?: string | null
          settlement_id?: string | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          adjustment_type?: string
          affects_payment?: boolean
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          beneficiary_id?: string
          beneficiary_type?: Database["public"]["Enums"]["agreement_party"]
          commission_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          idempotency_key?: string | null
          notes?: string | null
          organization_id?: string | null
          reason?: string
          rejection_reason?: string | null
          settlement_id?: string | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_adjustments_commission_id_fkey"
            columns: ["commission_id"]
            isOneToOne: false
            referencedRelation: "commissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_adjustments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_adjustments_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "commission_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_beneficiary_authorization_history: {
        Row: {
          action: Database["public"]["Enums"]["beneficiary_authorization_action"]
          actor_id: string | null
          authorization_id: string
          beneficiary_id: string
          beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          created_at: string
          id: string
          notes: string | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          action: Database["public"]["Enums"]["beneficiary_authorization_action"]
          actor_id?: string | null
          authorization_id: string
          beneficiary_id: string
          beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          created_at?: string
          id?: string
          notes?: string | null
          reason?: string | null
        }
        Update: {
          action?: Database["public"]["Enums"]["beneficiary_authorization_action"]
          actor_id?: string | null
          authorization_id?: string
          beneficiary_id?: string
          beneficiary_type?: Database["public"]["Enums"]["agreement_party"]
          created_at?: string
          id?: string
          notes?: string | null
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commission_beneficiary_authorization_hist_authorization_id_fkey"
            columns: ["authorization_id"]
            isOneToOne: false
            referencedRelation: "commission_beneficiary_authorizations"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_beneficiary_authorizations: {
        Row: {
          authorized_at: string
          authorized_by: string
          beneficiary_id: string
          beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          created_at: string
          id: string
          notes: string | null
          organization_id: string | null
          reason: string | null
          revoked_at: string | null
          revoked_by: string | null
          status: Database["public"]["Enums"]["beneficiary_authorization_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          authorized_at?: string
          authorized_by: string
          beneficiary_id: string
          beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          created_at?: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          status?: Database["public"]["Enums"]["beneficiary_authorization_status"]
          updated_at?: string
        }
        Update: {
          authorized_at?: string
          authorized_by?: string
          beneficiary_id?: string
          beneficiary_type?: Database["public"]["Enums"]["agreement_party"]
          created_at?: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          status?: Database["public"]["Enums"]["beneficiary_authorization_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_beneficiary_authorizations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_history: {
        Row: {
          action: string
          actor_id: string | null
          changes: NonNullable<Json>
          comment: string | null
          commission_id: string | null
          created_at: string
          from_status: Database["public"]["Enums"]["commission_status"] | null
          id: string
          owner_id: string
          to_status: Database["public"]["Enums"]["commission_status"] | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          changes?: NonNullable<Json>
          comment?: string | null
          commission_id?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["commission_status"] | null
          id?: string
          owner_id: string
          to_status?: Database["public"]["Enums"]["commission_status"] | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          changes?: NonNullable<Json>
          comment?: string | null
          commission_id?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["commission_status"] | null
          id?: string
          owner_id?: string
          to_status?: Database["public"]["Enums"]["commission_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "commission_history_commission_id_fkey"
            columns: ["commission_id"]
            isOneToOne: false
            referencedRelation: "commissions"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_settlement_documents: {
        Row: {
          adjustment_id: string | null
          amount: number | null
          commission_id: string | null
          created_at: string
          currency: string | null
          document_type: string
          file_name: string | null
          file_path: string
          file_size: number | null
          id: string
          invoice_date: string | null
          invoice_kind: string | null
          invoice_number: string | null
          mime_type: string | null
          notes: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          settlement_id: string
          status: string
          updated_at: string
          uploaded_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          adjustment_id?: string | null
          amount?: number | null
          commission_id?: string | null
          created_at?: string
          currency?: string | null
          document_type?: string
          file_name?: string | null
          file_path: string
          file_size?: number | null
          id?: string
          invoice_date?: string | null
          invoice_kind?: string | null
          invoice_number?: string | null
          mime_type?: string | null
          notes?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          settlement_id: string
          status?: string
          updated_at?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Update: {
          adjustment_id?: string | null
          amount?: number | null
          commission_id?: string | null
          created_at?: string
          currency?: string | null
          document_type?: string
          file_name?: string | null
          file_path?: string
          file_size?: number | null
          id?: string
          invoice_date?: string | null
          invoice_kind?: string | null
          invoice_number?: string | null
          mime_type?: string | null
          notes?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          settlement_id?: string
          status?: string
          updated_at?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commission_settlement_documents_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: false
            referencedRelation: "commission_adjustment_balances"
            referencedColumns: ["adjustment_id"]
          },
          {
            foreignKeyName: "commission_settlement_documents_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: false
            referencedRelation: "commission_adjustments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_settlement_documents_commission_id_fkey"
            columns: ["commission_id"]
            isOneToOne: false
            referencedRelation: "commissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_settlement_documents_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "commission_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_settlement_history: {
        Row: {
          action: string
          actor_id: string | null
          comment: string | null
          created_at: string
          from_status: Database["public"]["Enums"]["settlement_status"] | null
          id: string
          settlement_id: string
          to_status: Database["public"]["Enums"]["settlement_status"] | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          comment?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["settlement_status"] | null
          id?: string
          settlement_id: string
          to_status?: Database["public"]["Enums"]["settlement_status"] | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          comment?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["settlement_status"] | null
          id?: string
          settlement_id?: string
          to_status?: Database["public"]["Enums"]["settlement_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "commission_settlement_history_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "commission_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_settlement_items: {
        Row: {
          checkout_date: string | null
          commission_amount: number
          commission_id: string
          created_at: string
          currency: string
          eligible_on: string | null
          id: string
          settlement_id: string
        }
        ComputedFields: never
        Insert: {
          checkout_date?: string | null
          commission_amount: number
          commission_id: string
          created_at?: string
          currency: string
          eligible_on?: string | null
          id?: string
          settlement_id: string
        }
        Update: {
          checkout_date?: string | null
          commission_amount?: number
          commission_id?: string
          created_at?: string
          currency?: string
          eligible_on?: string | null
          id?: string
          settlement_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_settlement_items_commission_id_fkey"
            columns: ["commission_id"]
            isOneToOne: false
            referencedRelation: "commissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_settlement_items_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "commission_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_settlement_payments: {
        Row: {
          amount: number
          currency: string
          id: string
          notes: string | null
          payment_date: string
          payment_method: string
          payment_proof_path: string | null
          payment_reference: string | null
          reconciled_at: string | null
          reconciled_by: string | null
          reconciliation_notes: string | null
          reconciliation_status: string
          recorded_at: string
          recorded_by: string | null
          settlement_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          currency: string
          id?: string
          notes?: string | null
          payment_date: string
          payment_method?: string
          payment_proof_path?: string | null
          payment_reference?: string | null
          reconciled_at?: string | null
          reconciled_by?: string | null
          reconciliation_notes?: string | null
          reconciliation_status?: string
          recorded_at?: string
          recorded_by?: string | null
          settlement_id: string
        }
        Update: {
          amount?: number
          currency?: string
          id?: string
          notes?: string | null
          payment_date?: string
          payment_method?: string
          payment_proof_path?: string | null
          payment_reference?: string | null
          reconciled_at?: string | null
          reconciled_by?: string | null
          reconciliation_notes?: string | null
          reconciliation_status?: string
          recorded_at?: string
          recorded_by?: string | null
          settlement_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_settlement_payments_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: true
            referencedRelation: "commission_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_settlements: {
        Row: {
          beneficiary_id: string
          beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          commission_count: number
          created_at: string
          created_by: string | null
          currency: string
          id: string
          notes: string | null
          organization_id: string | null
          period_end: string
          period_start: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["settlement_status"]
          total_commission_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          beneficiary_id: string
          beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          commission_count?: number
          created_at?: string
          created_by?: string | null
          currency: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          period_end: string
          period_start: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["settlement_status"]
          total_commission_amount?: number
          updated_at?: string
        }
        Update: {
          beneficiary_id?: string
          beneficiary_type?: Database["public"]["Enums"]["agreement_party"]
          commission_count?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          notes?: string | null
          organization_id?: string | null
          period_end?: string
          period_start?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["settlement_status"]
          total_commission_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_settlements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      commissions: {
        Row: {
          agent_id: string | null
          agreement_id: string | null
          agreement_snapshot: NonNullable<Json>
          agreement_version: number | null
          base: Database["public"]["Enums"]["agreement_base"]
          base_amount: number | null
          booking_id: string | null
          booking_service_id: string | null
          calc_type: Database["public"]["Enums"]["commission_type"]
          calc_value: number
          commission_amount: number | null
          computed_at: string
          computed_by: string | null
          created_at: string
          currency: string
          entity: string
          entity_id: string
          exchange_rate: number | null
          exchange_rate_date: string | null
          exchange_rate_source: Database["public"]["Enums"]["rate_source"]
          id: string
          notes: string | null
          organization_id: string | null
          party_type: Database["public"]["Enums"]["agreement_party"] | null
          quotation_id: string | null
          rule_id: string | null
          rule_snapshot: NonNullable<Json>
          status: Database["public"]["Enums"]["commission_status"]
          transport_service_id: string | null
          updated_at: string
          user_id: string
          warnings: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          agreement_id?: string | null
          agreement_snapshot?: NonNullable<Json>
          agreement_version?: number | null
          base: Database["public"]["Enums"]["agreement_base"]
          base_amount?: number | null
          booking_id?: string | null
          booking_service_id?: string | null
          calc_type: Database["public"]["Enums"]["commission_type"]
          calc_value: number
          commission_amount?: number | null
          computed_at?: string
          computed_by?: string | null
          created_at?: string
          currency?: string
          entity: string
          entity_id: string
          exchange_rate?: number | null
          exchange_rate_date?: string | null
          exchange_rate_source?: Database["public"]["Enums"]["rate_source"]
          id?: string
          notes?: string | null
          organization_id?: string | null
          party_type?: Database["public"]["Enums"]["agreement_party"] | null
          quotation_id?: string | null
          rule_id?: string | null
          rule_snapshot?: NonNullable<Json>
          status?: Database["public"]["Enums"]["commission_status"]
          transport_service_id?: string | null
          updated_at?: string
          user_id: string
          warnings?: NonNullable<Json>
        }
        Update: {
          agent_id?: string | null
          agreement_id?: string | null
          agreement_snapshot?: NonNullable<Json>
          agreement_version?: number | null
          base?: Database["public"]["Enums"]["agreement_base"]
          base_amount?: number | null
          booking_id?: string | null
          booking_service_id?: string | null
          calc_type?: Database["public"]["Enums"]["commission_type"]
          calc_value?: number
          commission_amount?: number | null
          computed_at?: string
          computed_by?: string | null
          created_at?: string
          currency?: string
          entity?: string
          entity_id?: string
          exchange_rate?: number | null
          exchange_rate_date?: string | null
          exchange_rate_source?: Database["public"]["Enums"]["rate_source"]
          id?: string
          notes?: string | null
          organization_id?: string | null
          party_type?: Database["public"]["Enums"]["agreement_party"] | null
          quotation_id?: string | null
          rule_id?: string | null
          rule_snapshot?: NonNullable<Json>
          status?: Database["public"]["Enums"]["commission_status"]
          transport_service_id?: string | null
          updated_at?: string
          user_id?: string
          warnings?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "commissions_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "commercial_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_booking_service_id_fkey"
            columns: ["booking_service_id"]
            isOneToOne: false
            referencedRelation: "booking_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "quotations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "agreement_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_transport_service_id_fkey"
            columns: ["transport_service_id"]
            isOneToOne: false
            referencedRelation: "transport_services"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_events: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          entity: string | null
          entity_id: string | null
          error_message: string | null
          event_type: Database["public"]["Enums"]["communication_event_type"]
          id: string
          message: string
          owner_id: string | null
          phone: string | null
          recipient_name: string | null
          recipient_user_id: string | null
          scheduled_for: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["communication_event_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          entity?: string | null
          entity_id?: string | null
          error_message?: string | null
          event_type: Database["public"]["Enums"]["communication_event_type"]
          id?: string
          message: string
          owner_id?: string | null
          phone?: string | null
          recipient_name?: string | null
          recipient_user_id?: string | null
          scheduled_for?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["communication_event_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          entity?: string | null
          entity_id?: string | null
          error_message?: string | null
          event_type?: Database["public"]["Enums"]["communication_event_type"]
          id?: string
          message?: string
          owner_id?: string | null
          phone?: string | null
          recipient_name?: string | null
          recipient_user_id?: string | null
          scheduled_for?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["communication_event_status"]
          updated_at?: string
        }
        Relationships: []
      }
      companies: {
        Row: {
          city: string | null
          contact_name: string | null
          country: string | null
          created_at: string
          email: string | null
          id: string
          kind: Database["public"]["Enums"]["company_kind"]
          name: string
          notes: string | null
          organization_id: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          state: string | null
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["company_kind"]
          name: string
          notes?: string | null
          organization_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          state?: string | null
          updated_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          city?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["company_kind"]
          name?: string
          notes?: string | null
          organization_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          state?: string | null
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "companies_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      company_settings: {
        Row: {
          accent_color: string
          address: string | null
          analysis_currency: string
          company_name: string | null
          created_at: string
          email: string | null
          facebook: string | null
          footer_text: string | null
          id: string
          instagram: string | null
          lead_assignment_enabled: boolean
          lead_assignment_mode: Database["public"]["Enums"]["lead_assignment_mode"]
          lead_assignment_rules: NonNullable<Json>
          linkedin: string | null
          logo_path: string | null
          primary_color: string
          show_developer_branding: boolean
          tiktok: string | null
          updated_at: string
          user_id: string
          website: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          address?: string | null
          analysis_currency?: string
          company_name?: string | null
          created_at?: string
          email?: string | null
          facebook?: string | null
          footer_text?: string | null
          id?: string
          instagram?: string | null
          lead_assignment_enabled?: boolean
          lead_assignment_mode?: Database["public"]["Enums"]["lead_assignment_mode"]
          lead_assignment_rules?: NonNullable<Json>
          linkedin?: string | null
          logo_path?: string | null
          primary_color?: string
          show_developer_branding?: boolean
          tiktok?: string | null
          updated_at?: string
          user_id: string
          website?: string | null
          whatsapp?: string | null
        }
        Update: {
          accent_color?: string
          address?: string | null
          analysis_currency?: string
          company_name?: string | null
          created_at?: string
          email?: string | null
          facebook?: string | null
          footer_text?: string | null
          id?: string
          instagram?: string | null
          lead_assignment_enabled?: boolean
          lead_assignment_mode?: Database["public"]["Enums"]["lead_assignment_mode"]
          lead_assignment_rules?: NonNullable<Json>
          linkedin?: string | null
          logo_path?: string | null
          primary_color?: string
          show_developer_branding?: boolean
          tiktok?: string | null
          updated_at?: string
          user_id?: string
          website?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      currencies: {
        Row: {
          created_at: string
          decimal_places: number
          id: string
          is_active: boolean
          iso_code: string
          name: string
          symbol: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decimal_places?: number
          id?: string
          is_active?: boolean
          iso_code: string
          name: string
          symbol?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          decimal_places?: number
          id?: string
          is_active?: boolean
          iso_code?: string
          name?: string
          symbol?: string
          updated_at?: string
        }
        Relationships: []
      }
      currency_exchange_rates: {
        Row: {
          created_at: string
          created_by: string | null
          exchange_rate: number
          from_currency_id: string
          id: string
          note: string | null
          rate_type: string
          source: string
          to_currency_id: string
          valid_from: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          exchange_rate: number
          from_currency_id: string
          id?: string
          note?: string | null
          rate_type?: string
          source?: string
          to_currency_id: string
          valid_from?: string
          valid_until?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          exchange_rate?: number
          from_currency_id?: string
          id?: string
          note?: string | null
          rate_type?: string
          source?: string
          to_currency_id?: string
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "currency_exchange_rates_from_currency_id_fkey"
            columns: ["from_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "currency_exchange_rates_to_currency_id_fkey"
            columns: ["to_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
        ]
      }
      destinations: {
        Row: {
          active: boolean
          country: string
          created_at: string
          created_by: string | null
          id: string
          name: string
          organization_id: string | null
          state: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          country?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          organization_id?: string | null
          state?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          country?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          organization_id?: string | null
          state?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "destinations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      exchange_rates: {
        Row: {
          base_currency: string
          created_at: string
          created_by: string | null
          effective_date: string
          id: string
          is_snapshot: boolean
          note: string | null
          quote_currency: string
          rate: number
          snapshot_of: string | null
          source: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          base_currency?: string
          created_at?: string
          created_by?: string | null
          effective_date?: string
          id?: string
          is_snapshot?: boolean
          note?: string | null
          quote_currency?: string
          rate: number
          snapshot_of?: string | null
          source?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          base_currency?: string
          created_at?: string
          created_by?: string | null
          effective_date?: string
          id?: string
          is_snapshot?: boolean
          note?: string | null
          quote_currency?: string
          rate?: number
          snapshot_of?: string | null
          source?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exchange_rates_snapshot_of_fkey"
            columns: ["snapshot_of"]
            isOneToOne: false
            referencedRelation: "exchange_rates"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_requests: {
        Row: {
          adults: number
          children: number
          created_at: string
          destination: string | null
          id: string
          infants: number
          notes: string | null
          organization_id: string | null
          owner_id: string | null
          request_source: Database["public"]["Enums"]["itinerary_request_source"]
          status: Database["public"]["Enums"]["itinerary_request_status"]
          travel_end: string | null
          travel_start: string | null
        }
        ComputedFields: never
        Insert: {
          adults?: number
          children?: number
          created_at?: string
          destination?: string | null
          id?: string
          infants?: number
          notes?: string | null
          organization_id?: string | null
          owner_id?: string | null
          request_source?: Database["public"]["Enums"]["itinerary_request_source"]
          status?: Database["public"]["Enums"]["itinerary_request_status"]
          travel_end?: string | null
          travel_start?: string | null
        }
        Update: {
          adults?: number
          children?: number
          created_at?: string
          destination?: string | null
          id?: string
          infants?: number
          notes?: string | null
          organization_id?: string | null
          owner_id?: string | null
          request_source?: Database["public"]["Enums"]["itinerary_request_source"]
          status?: Database["public"]["Enums"]["itinerary_request_status"]
          travel_end?: string | null
          travel_start?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_requests_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_rules: {
        Row: {
          active: boolean
          compatible_destinations: string[]
          compatible_seasons: string[]
          created_at: string
          id: string
          maximum_nights: number | null
          maximum_passengers: number | null
          minimum_nights: number | null
          minimum_passengers: number | null
          priority: number
          template_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          compatible_destinations?: string[]
          compatible_seasons?: string[]
          created_at?: string
          id?: string
          maximum_nights?: number | null
          maximum_passengers?: number | null
          minimum_nights?: number | null
          minimum_passengers?: number | null
          priority?: number
          template_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          compatible_destinations?: string[]
          compatible_seasons?: string[]
          created_at?: string
          id?: string
          maximum_nights?: number | null
          maximum_passengers?: number | null
          minimum_nights?: number | null
          minimum_passengers?: number | null
          priority?: number
          template_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_rules_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "itinerary_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_template_items: {
        Row: {
          created_at: string
          day_number: number
          id: string
          mandatory: boolean
          notes: string | null
          optional: boolean
          sequence: number
          service_kind: Database["public"]["Enums"]["itinerary_service_kind"]
          template_id: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_number?: number
          id?: string
          mandatory?: boolean
          notes?: string | null
          optional?: boolean
          sequence?: number
          service_kind?: Database["public"]["Enums"]["itinerary_service_kind"]
          template_id: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          day_number?: number
          id?: string
          mandatory?: boolean
          notes?: string | null
          optional?: boolean
          sequence?: number
          service_kind?: Database["public"]["Enums"]["itinerary_service_kind"]
          template_id?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_template_items_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "itinerary_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_templates: {
        Row: {
          active: boolean
          code: string
          created_at: string
          description: string | null
          destination: string | null
          duration_days: number
          duration_nights: number
          id: string
          itinerary_type: Database["public"]["Enums"]["itinerary_type"]
          name: string
          organization_id: string | null
          owner_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          description?: string | null
          destination?: string | null
          duration_days?: number
          duration_nights?: number
          id?: string
          itinerary_type?: Database["public"]["Enums"]["itinerary_type"]
          name: string
          organization_id?: string | null
          owner_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          description?: string | null
          destination?: string | null
          duration_days?: number
          duration_nights?: number
          id?: string
          itinerary_type?: Database["public"]["Enums"]["itinerary_type"]
          name?: string
          organization_id?: string | null
          owner_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_versions: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          published: boolean
          snapshot: Json | null
          template_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          published?: boolean
          snapshot?: Json | null
          template_id: string
          version?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          published?: boolean
          snapshot?: Json | null
          template_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_versions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "itinerary_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_history: {
        Row: {
          action: string
          actor_id: string | null
          changes: NonNullable<Json>
          comment: string | null
          created_at: string
          from_status: Database["public"]["Enums"]["lead_status"] | null
          id: string
          lead_id: string
          owner_id: string
          to_status: Database["public"]["Enums"]["lead_status"] | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          changes?: NonNullable<Json>
          comment?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["lead_status"] | null
          id?: string
          lead_id: string
          owner_id: string
          to_status?: Database["public"]["Enums"]["lead_status"] | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          changes?: NonNullable<Json>
          comment?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["lead_status"] | null
          id?: string
          lead_id?: string
          owner_id?: string
          to_status?: Database["public"]["Enums"]["lead_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          adults_count: number | null
          assigned_agent_id: string | null
          assigned_at: string | null
          assigned_by: string | null
          budget_amount: number | null
          budget_currency: string
          children_ages: string | null
          children_count: number | null
          city: string | null
          client_id: string | null
          commercial_notes: string | null
          converted_at: string | null
          country: string | null
          created_at: string
          days_count: number | null
          destination: string | null
          email: string | null
          first_name: string
          id: string
          language: string | null
          last_activity_at: string
          last_name: string | null
          nights_count: number | null
          notes: string | null
          opportunity_id: string | null
          organization_id: string | null
          pax_count: number | null
          person_id: string | null
          quotation_id: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          services_interest: string[]
          source: Database["public"]["Enums"]["lead_source"]
          status: Database["public"]["Enums"]["lead_status"]
          travel_date: string | null
          trip_type: Database["public"]["Enums"]["trip_type"] | null
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          adults_count?: number | null
          assigned_agent_id?: string | null
          assigned_at?: string | null
          assigned_by?: string | null
          budget_amount?: number | null
          budget_currency?: string
          children_ages?: string | null
          children_count?: number | null
          city?: string | null
          client_id?: string | null
          commercial_notes?: string | null
          converted_at?: string | null
          country?: string | null
          created_at?: string
          days_count?: number | null
          destination?: string | null
          email?: string | null
          first_name: string
          id?: string
          language?: string | null
          last_activity_at?: string
          last_name?: string | null
          nights_count?: number | null
          notes?: string | null
          opportunity_id?: string | null
          organization_id?: string | null
          pax_count?: number | null
          person_id?: string | null
          quotation_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          services_interest?: string[]
          source?: Database["public"]["Enums"]["lead_source"]
          status?: Database["public"]["Enums"]["lead_status"]
          travel_date?: string | null
          trip_type?: Database["public"]["Enums"]["trip_type"] | null
          updated_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          adults_count?: number | null
          assigned_agent_id?: string | null
          assigned_at?: string | null
          assigned_by?: string | null
          budget_amount?: number | null
          budget_currency?: string
          children_ages?: string | null
          children_count?: number | null
          city?: string | null
          client_id?: string | null
          commercial_notes?: string | null
          converted_at?: string | null
          country?: string | null
          created_at?: string
          days_count?: number | null
          destination?: string | null
          email?: string | null
          first_name?: string
          id?: string
          language?: string | null
          last_activity_at?: string
          last_name?: string | null
          nights_count?: number | null
          notes?: string | null
          opportunity_id?: string | null
          organization_id?: string | null
          pax_count?: number | null
          person_id?: string | null
          quotation_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          services_interest?: string[]
          source?: Database["public"]["Enums"]["lead_source"]
          status?: Database["public"]["Enums"]["lead_status"]
          travel_date?: string | null
          trip_type?: Database["public"]["Enums"]["trip_type"] | null
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_assigned_agent_id_fkey"
            columns: ["assigned_agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "quotations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          data: NonNullable<Json>
          entity: string | null
          entity_id: string | null
          id: string
          kind: string
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          data?: NonNullable<Json>
          entity?: string | null
          entity_id?: string | null
          id?: string
          kind?: string
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          data?: NonNullable<Json>
          entity?: string | null
          entity_id?: string | null
          id?: string
          kind?: string
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          assigned_agent_id: string | null
          assigned_at: string | null
          assigned_by: string | null
          client_id: string
          created_at: string
          currency: string
          estimated_value: number
          expected_close_date: string | null
          id: string
          lead_id: string | null
          lead_source: Database["public"]["Enums"]["lead_source"]
          lost_reason: string | null
          next_action: string | null
          next_contact_date: string | null
          notes: string | null
          organization_id: string
          owner_user_id: string
          position: number | null
          probability: number
          quotation_id: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          stage: Database["public"]["Enums"]["opportunity_stage"]
          stage_changed_at: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_agent_id?: string | null
          assigned_at?: string | null
          assigned_by?: string | null
          client_id: string
          created_at?: string
          currency?: string
          estimated_value?: number
          expected_close_date?: string | null
          id?: string
          lead_id?: string | null
          lead_source?: Database["public"]["Enums"]["lead_source"]
          lost_reason?: string | null
          next_action?: string | null
          next_contact_date?: string | null
          notes?: string | null
          organization_id: string
          owner_user_id: string
          position?: number | null
          probability?: number
          quotation_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          stage?: Database["public"]["Enums"]["opportunity_stage"]
          stage_changed_at?: string | null
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_agent_id?: string | null
          assigned_at?: string | null
          assigned_by?: string | null
          client_id?: string
          created_at?: string
          currency?: string
          estimated_value?: number
          expected_close_date?: string | null
          id?: string
          lead_id?: string | null
          lead_source?: Database["public"]["Enums"]["lead_source"]
          lost_reason?: string | null
          next_action?: string | null
          next_contact_date?: string | null
          notes?: string | null
          organization_id?: string
          owner_user_id?: string
          position?: number | null
          probability?: number
          quotation_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          stage?: Database["public"]["Enums"]["opportunity_stage"]
          stage_changed_at?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunities_assigned_agent_id_fkey"
            columns: ["assigned_agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "quotations"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          from_stage: Database["public"]["Enums"]["opportunity_stage"] | null
          id: string
          notes: string | null
          opportunity_id: string
          to_stage: Database["public"]["Enums"]["opportunity_stage"]
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          from_stage?: Database["public"]["Enums"]["opportunity_stage"] | null
          id?: string
          notes?: string | null
          opportunity_id: string
          to_stage: Database["public"]["Enums"]["opportunity_stage"]
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          from_stage?: Database["public"]["Enums"]["opportunity_stage"] | null
          id?: string
          notes?: string | null
          opportunity_id?: string
          to_stage?: Database["public"]["Enums"]["opportunity_stage"]
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_history_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_stage_config: {
        Row: {
          created_at: string
          default_probability: number
          display_name: string
          id: string
          is_active: boolean
          pipeline_group: string
          sort_order: number
          stage: Database["public"]["Enums"]["opportunity_stage"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_probability?: number
          display_name: string
          id?: string
          is_active?: boolean
          pipeline_group: string
          sort_order: number
          stage: Database["public"]["Enums"]["opportunity_stage"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_probability?: number
          display_name?: string
          id?: string
          is_active?: boolean
          pipeline_group?: string
          sort_order?: number
          stage?: Database["public"]["Enums"]["opportunity_stage"]
          updated_at?: string
        }
        Relationships: []
      }
      orchestrator_rules: {
        Row: {
          actions: NonNullable<Json>
          active: boolean
          conditions: NonNullable<Json>
          created_at: string
          id: string
          name: string
          organization_id: string | null
          priority: number
          rule_type: Database["public"]["Enums"]["orchestrator_rule_type"]
          scope: Database["public"]["Enums"]["orchestrator_rule_scope"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actions?: NonNullable<Json>
          active?: boolean
          conditions?: NonNullable<Json>
          created_at?: string
          id?: string
          name: string
          organization_id?: string | null
          priority?: number
          rule_type: Database["public"]["Enums"]["orchestrator_rule_type"]
          scope?: Database["public"]["Enums"]["orchestrator_rule_scope"]
          updated_at?: string
          user_id?: string
        }
        Update: {
          actions?: NonNullable<Json>
          active?: boolean
          conditions?: NonNullable<Json>
          created_at?: string
          id?: string
          name?: string
          organization_id?: string | null
          priority?: number
          rule_type?: Database["public"]["Enums"]["orchestrator_rule_type"]
          scope?: Database["public"]["Enums"]["orchestrator_rule_scope"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orchestrator_rules_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      orchestrator_scores: {
        Row: {
          availability_score: number | null
          calculation_metadata: NonNullable<Json>
          created_at: string
          final_score: number | null
          id: string
          pricing_score: number | null
          provider_score: number | null
          quality_score: number | null
          search_request_id: string
          search_result_id: string
        }
        ComputedFields: never
        Insert: {
          availability_score?: number | null
          calculation_metadata?: NonNullable<Json>
          created_at?: string
          final_score?: number | null
          id?: string
          pricing_score?: number | null
          provider_score?: number | null
          quality_score?: number | null
          search_request_id: string
          search_result_id: string
        }
        Update: {
          availability_score?: number | null
          calculation_metadata?: NonNullable<Json>
          created_at?: string
          final_score?: number | null
          id?: string
          pricing_score?: number | null
          provider_score?: number | null
          quality_score?: number | null
          search_request_id?: string
          search_result_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orchestrator_scores_search_request_id_fkey"
            columns: ["search_request_id"]
            isOneToOne: false
            referencedRelation: "search_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orchestrator_scores_search_result_id_fkey"
            columns: ["search_result_id"]
            isOneToOne: false
            referencedRelation: "search_results"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_invitations: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          last_sent_at: string | null
          network_id: string | null
          organization_id: string
          responded_at: string | null
          role: Database["public"]["Enums"]["organization_member_role"]
          send_count: number
          state: Database["public"]["Enums"]["invitation_status"]
          status: Database["public"]["Enums"]["organization_member_status"]
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          last_sent_at?: string | null
          network_id?: string | null
          organization_id: string
          responded_at?: string | null
          role: Database["public"]["Enums"]["organization_member_role"]
          send_count?: number
          state?: Database["public"]["Enums"]["invitation_status"]
          status?: Database["public"]["Enums"]["organization_member_status"]
          token?: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          last_sent_at?: string | null
          network_id?: string | null
          organization_id?: string
          responded_at?: string | null
          role?: Database["public"]["Enums"]["organization_member_role"]
          send_count?: number
          state?: Database["public"]["Enums"]["invitation_status"]
          status?: Database["public"]["Enums"]["organization_member_status"]
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_invitations_network_id_fkey"
            columns: ["network_id"]
            isOneToOne: false
            referencedRelation: "agency_networks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_invitations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          created_at: string
          id: string
          invited_by: string | null
          is_owner: boolean
          organization_id: string
          role: Database["public"]["Enums"]["organization_member_role"]
          status: Database["public"]["Enums"]["organization_member_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          invited_by?: string | null
          is_owner?: boolean
          organization_id: string
          role?: Database["public"]["Enums"]["organization_member_role"]
          status?: Database["public"]["Enums"]["organization_member_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          invited_by?: string | null
          is_owner?: boolean
          organization_id?: string
          role?: Database["public"]["Enums"]["organization_member_role"]
          status?: Database["public"]["Enums"]["organization_member_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_roles: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          organization_id: string
          role: Database["public"]["Enums"]["organization_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          organization_id: string
          role: Database["public"]["Enums"]["organization_role"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          organization_id?: string
          role?: Database["public"]["Enums"]["organization_role"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_roles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          accent_color: string | null
          address: string | null
          analysis_currency_id: string | null
          base_currency_id: string | null
          city: string | null
          contact_name: string | null
          country: string | null
          created_at: string
          email: string | null
          facebook: string | null
          footer_text: string | null
          id: string
          instagram: string | null
          legal_name: string | null
          logo_path: string | null
          network_id: string | null
          notes: string | null
          notification_email: string | null
          phone: string | null
          postal_code: string | null
          primary_color: string | null
          state: string | null
          status: Database["public"]["Enums"]["record_status"]
          tax_condition: string | null
          tax_id: string | null
          tax_id_type: string | null
          trade_name: string
          updated_at: string
          user_id: string
          website: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          address?: string | null
          analysis_currency_id?: string | null
          base_currency_id?: string | null
          city?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          facebook?: string | null
          footer_text?: string | null
          id?: string
          instagram?: string | null
          legal_name?: string | null
          logo_path?: string | null
          network_id?: string | null
          notes?: string | null
          notification_email?: string | null
          phone?: string | null
          postal_code?: string | null
          primary_color?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["record_status"]
          tax_condition?: string | null
          tax_id?: string | null
          tax_id_type?: string | null
          trade_name: string
          updated_at?: string
          user_id?: string
          website?: string | null
          whatsapp?: string | null
        }
        Update: {
          accent_color?: string | null
          address?: string | null
          analysis_currency_id?: string | null
          base_currency_id?: string | null
          city?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          facebook?: string | null
          footer_text?: string | null
          id?: string
          instagram?: string | null
          legal_name?: string | null
          logo_path?: string | null
          network_id?: string | null
          notes?: string | null
          notification_email?: string | null
          phone?: string | null
          postal_code?: string | null
          primary_color?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["record_status"]
          tax_condition?: string | null
          tax_id?: string | null
          tax_id_type?: string | null
          trade_name?: string
          updated_at?: string
          user_id?: string
          website?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organizations_analysis_currency_id_fkey"
            columns: ["analysis_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organizations_base_currency_id_fkey"
            columns: ["base_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organizations_network_id_fkey"
            columns: ["network_id"]
            isOneToOne: false
            referencedRelation: "agency_networks"
            referencedColumns: ["id"]
          },
        ]
      }
      package_components: {
        Row: {
          component_type: Database["public"]["Enums"]["package_component_type"]
          created_at: string
          id: string
          metadata: NonNullable<Json>
          order_index: number
          package_id: string
          search_result_id: string
        }
        ComputedFields: never
        Insert: {
          component_type?: Database["public"]["Enums"]["package_component_type"]
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          order_index?: number
          package_id: string
          search_result_id: string
        }
        Update: {
          component_type?: Database["public"]["Enums"]["package_component_type"]
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          order_index?: number
          package_id?: string
          search_result_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_components_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "package_compositions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_components_search_result_id_fkey"
            columns: ["search_result_id"]
            isOneToOne: false
            referencedRelation: "search_results"
            referencedColumns: ["id"]
          },
        ]
      }
      package_compositions: {
        Row: {
          created_at: string
          currency: string | null
          id: string
          metadata: NonNullable<Json>
          name: string | null
          score: number | null
          search_request_id: string
          status: Database["public"]["Enums"]["package_composition_status"]
          total_amount: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string | null
          id?: string
          metadata?: NonNullable<Json>
          name?: string | null
          score?: number | null
          search_request_id: string
          status?: Database["public"]["Enums"]["package_composition_status"]
          total_amount?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string | null
          id?: string
          metadata?: NonNullable<Json>
          name?: string | null
          score?: number | null
          search_request_id?: string
          status?: Database["public"]["Enums"]["package_composition_status"]
          total_amount?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_compositions_search_request_id_fkey"
            columns: ["search_request_id"]
            isOneToOne: false
            referencedRelation: "search_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      package_constraints: {
        Row: {
          constraint_type: Database["public"]["Enums"]["package_constraint_type"]
          created_at: string
          id: string
          operator: Database["public"]["Enums"]["package_constraint_operator"]
          package_template_id: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          constraint_type: Database["public"]["Enums"]["package_constraint_type"]
          created_at?: string
          id?: string
          operator?: Database["public"]["Enums"]["package_constraint_operator"]
          package_template_id: string
          value?: NonNullable<Json>
        }
        Update: {
          constraint_type?: Database["public"]["Enums"]["package_constraint_type"]
          created_at?: string
          id?: string
          operator?: Database["public"]["Enums"]["package_constraint_operator"]
          package_template_id?: string
          value?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "package_constraints_package_template_id_fkey"
            columns: ["package_template_id"]
            isOneToOne: false
            referencedRelation: "package_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      package_rules: {
        Row: {
          action: NonNullable<Json>
          active: boolean
          condition: NonNullable<Json>
          created_at: string
          id: string
          package_template_id: string
          priority: number
          rule_type: Database["public"]["Enums"]["package_rule_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action?: NonNullable<Json>
          active?: boolean
          condition?: NonNullable<Json>
          created_at?: string
          id?: string
          package_template_id: string
          priority?: number
          rule_type: Database["public"]["Enums"]["package_rule_type"]
          updated_at?: string
        }
        Update: {
          action?: NonNullable<Json>
          active?: boolean
          condition?: NonNullable<Json>
          created_at?: string
          id?: string
          package_template_id?: string
          priority?: number
          rule_type?: Database["public"]["Enums"]["package_rule_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_rules_package_template_id_fkey"
            columns: ["package_template_id"]
            isOneToOne: false
            referencedRelation: "package_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      package_template_items: {
        Row: {
          component_type: Database["public"]["Enums"]["package_item_component_type"]
          created_at: string
          id: string
          metadata: NonNullable<Json>
          order_index: number
          package_template_id: string
          product_id: string
          product_variant_id: string | null
          quantity: number
          required: boolean
        }
        ComputedFields: never
        Insert: {
          component_type?: Database["public"]["Enums"]["package_item_component_type"]
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          order_index?: number
          package_template_id: string
          product_id: string
          product_variant_id?: string | null
          quantity?: number
          required?: boolean
        }
        Update: {
          component_type?: Database["public"]["Enums"]["package_item_component_type"]
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          order_index?: number
          package_template_id?: string
          product_id?: string
          product_variant_id?: string | null
          quantity?: number
          required?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "package_template_items_package_template_id_fkey"
            columns: ["package_template_id"]
            isOneToOne: false
            referencedRelation: "package_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_template_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_template_items_product_variant_id_fkey"
            columns: ["product_variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      package_templates: {
        Row: {
          created_at: string
          description: string | null
          destination_city: string | null
          destination_country: string | null
          destination_state: string | null
          duration_days: number | null
          id: string
          metadata: NonNullable<Json>
          name: string
          organization_id: string | null
          priority: number
          status: Database["public"]["Enums"]["package_template_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          destination_city?: string | null
          destination_country?: string | null
          destination_state?: string | null
          duration_days?: number | null
          id?: string
          metadata?: NonNullable<Json>
          name: string
          organization_id?: string | null
          priority?: number
          status?: Database["public"]["Enums"]["package_template_status"]
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          destination_city?: string | null
          destination_country?: string | null
          destination_state?: string | null
          duration_days?: number | null
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          organization_id?: string | null
          priority?: number
          status?: Database["public"]["Enums"]["package_template_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      package_versions: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          package_template_id: string
          snapshot: NonNullable<Json>
          status: Database["public"]["Enums"]["package_version_status"]
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          package_template_id: string
          snapshot?: NonNullable<Json>
          status?: Database["public"]["Enums"]["package_version_status"]
          version?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          package_template_id?: string
          snapshot?: NonNullable<Json>
          status?: Database["public"]["Enums"]["package_version_status"]
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "package_versions_package_template_id_fkey"
            columns: ["package_template_id"]
            isOneToOne: false
            referencedRelation: "package_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      passenger_categories: {
        Row: {
          code: string
          created_at: string
          id: string
          is_free: boolean
          label: string
          max_age: number | null
          min_age: number | null
          notes: string | null
          occupies_seat: boolean
          organization_id: string | null
          passenger_type: Database["public"]["Enums"]["passenger_type"] | null
          record_status: Database["public"]["Enums"]["record_status"]
          requires_document: boolean
          sort_order: number
          status: Database["public"]["Enums"]["tariff_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_free?: boolean
          label: string
          max_age?: number | null
          min_age?: number | null
          notes?: string | null
          occupies_seat?: boolean
          organization_id?: string | null
          passenger_type?: Database["public"]["Enums"]["passenger_type"] | null
          record_status?: Database["public"]["Enums"]["record_status"]
          requires_document?: boolean
          sort_order?: number
          status?: Database["public"]["Enums"]["tariff_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_free?: boolean
          label?: string
          max_age?: number | null
          min_age?: number | null
          notes?: string | null
          occupies_seat?: boolean
          organization_id?: string | null
          passenger_type?: Database["public"]["Enums"]["passenger_type"] | null
          record_status?: Database["public"]["Enums"]["record_status"]
          requires_document?: boolean
          sort_order?: number
          status?: Database["public"]["Enums"]["tariff_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "passenger_categories_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      passenger_pricing_groups: {
        Row: {
          adult_max: number | null
          adult_min: number | null
          child_max: number | null
          child_min: number | null
          created_at: string
          description: string | null
          id: string
          infant_max: number | null
          infant_min: number | null
          name: string
          pricing_profile_id: string
        }
        ComputedFields: never
        Insert: {
          adult_max?: number | null
          adult_min?: number | null
          child_max?: number | null
          child_min?: number | null
          created_at?: string
          description?: string | null
          id?: string
          infant_max?: number | null
          infant_min?: number | null
          name: string
          pricing_profile_id: string
        }
        Update: {
          adult_max?: number | null
          adult_min?: number | null
          child_max?: number | null
          child_min?: number | null
          created_at?: string
          description?: string | null
          id?: string
          infant_max?: number | null
          infant_min?: number | null
          name?: string
          pricing_profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "passenger_pricing_groups_pricing_profile_id_fkey"
            columns: ["pricing_profile_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      permission_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          id: string
          role: Database["public"]["Enums"]["app_role"] | null
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          role?: Database["public"]["Enums"]["app_role"] | null
          target_user_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          role?: Database["public"]["Enums"]["app_role"] | null
          target_user_id?: string
        }
        Relationships: []
      }
      person_roles: {
        Row: {
          created_at: string
          id: string
          organization_id: string
          person_id: string
          role_type: Database["public"]["Enums"]["person_role_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          person_id: string
          role_type: Database["public"]["Enums"]["person_role_type"]
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          person_id?: string
          role_type?: Database["public"]["Enums"]["person_role_type"]
        }
        Relationships: [
          {
            foreignKeyName: "person_roles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_roles_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
        ]
      }
      persons: {
        Row: {
          avatar_url: string | null
          birth_date: string | null
          created_at: string
          document_number: string | null
          document_type: string | null
          email: string | null
          first_name: string | null
          id: string
          language: string | null
          last_name: string | null
          nationality: string | null
          notes: string | null
          organization_id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string
          document_number?: string | null
          document_type?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          language?: string | null
          last_name?: string | null
          nationality?: string | null
          notes?: string | null
          organization_id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string
          document_number?: string | null
          document_type?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          language?: string | null
          last_name?: string | null
          nationality?: string | null
          notes?: string | null
          organization_id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "persons_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_conditions: {
        Row: {
          condition_type: Database["public"]["Enums"]["pricing_condition_type"]
          created_at: string
          id: string
          operator: Database["public"]["Enums"]["pricing_condition_operator"]
          pricing_profile_id: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          condition_type: Database["public"]["Enums"]["pricing_condition_type"]
          created_at?: string
          id?: string
          operator?: Database["public"]["Enums"]["pricing_condition_operator"]
          pricing_profile_id: string
          value?: NonNullable<Json>
        }
        Update: {
          condition_type?: Database["public"]["Enums"]["pricing_condition_type"]
          created_at?: string
          id?: string
          operator?: Database["public"]["Enums"]["pricing_condition_operator"]
          pricing_profile_id?: string
          value?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "pricing_conditions_pricing_profile_id_fkey"
            columns: ["pricing_profile_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_rules: {
        Row: {
          active: boolean
          calculation_type: Database["public"]["Enums"]["pricing_calculation_type"]
          created_at: string
          currency: string | null
          id: string
          max_age: number | null
          max_quantity: number | null
          min_age: number | null
          min_quantity: number | null
          notes: string | null
          passenger_type: Database["public"]["Enums"]["pricing_passenger_type"]
          pricing_profile_id: string
          priority: number
          rule_type: Database["public"]["Enums"]["pricing_rule_type"]
          season_code: string | null
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          calculation_type: Database["public"]["Enums"]["pricing_calculation_type"]
          created_at?: string
          currency?: string | null
          id?: string
          max_age?: number | null
          max_quantity?: number | null
          min_age?: number | null
          min_quantity?: number | null
          notes?: string | null
          passenger_type?: Database["public"]["Enums"]["pricing_passenger_type"]
          pricing_profile_id: string
          priority?: number
          rule_type: Database["public"]["Enums"]["pricing_rule_type"]
          season_code?: string | null
          updated_at?: string
          value?: number
        }
        Update: {
          active?: boolean
          calculation_type?: Database["public"]["Enums"]["pricing_calculation_type"]
          created_at?: string
          currency?: string | null
          id?: string
          max_age?: number | null
          max_quantity?: number | null
          min_age?: number | null
          min_quantity?: number | null
          notes?: string | null
          passenger_type?: Database["public"]["Enums"]["pricing_passenger_type"]
          pricing_profile_id?: string
          priority?: number
          rule_type?: Database["public"]["Enums"]["pricing_rule_type"]
          season_code?: string | null
          updated_at?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "pricing_rules_pricing_profile_id_fkey"
            columns: ["pricing_profile_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      product_attributes: {
        Row: {
          attribute_key: string
          attribute_value: string | null
          created_at: string
          id: string
          product_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attribute_key: string
          attribute_value?: string | null
          created_at?: string
          id?: string
          product_id: string
          updated_at?: string
        }
        Update: {
          attribute_key?: string
          attribute_value?: string | null
          created_at?: string
          id?: string
          product_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_attributes_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_availability_blocks: {
        Row: {
          booking_id: string | null
          created_at: string
          created_by: string | null
          end_date: string
          external_uid: string | null
          id: string
          origin: Database["public"]["Enums"]["availability_block_origin"]
          product_id: string
          product_variant_id: string | null
          reason: string | null
          source_id: string | null
          start_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          created_at?: string
          created_by?: string | null
          end_date: string
          external_uid?: string | null
          id?: string
          origin?: Database["public"]["Enums"]["availability_block_origin"]
          product_id: string
          product_variant_id?: string | null
          reason?: string | null
          source_id?: string | null
          start_date: string
          updated_at?: string
        }
        Update: {
          booking_id?: string | null
          created_at?: string
          created_by?: string | null
          end_date?: string
          external_uid?: string | null
          id?: string
          origin?: Database["public"]["Enums"]["availability_block_origin"]
          product_id?: string
          product_variant_id?: string | null
          reason?: string | null
          source_id?: string | null
          start_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_availability_blocks_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_availability_blocks_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_availability_blocks_product_variant_id_fkey"
            columns: ["product_variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_availability_blocks_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "availability_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      product_availability_profiles: {
        Row: {
          availability_mode: Database["public"]["Enums"]["product_availability_mode"]
          created_at: string
          id: string
          name: string
          notes: string | null
          priority: number
          product_id: string
          product_variant_id: string | null
          status: Database["public"]["Enums"]["product_availability_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          availability_mode?: Database["public"]["Enums"]["product_availability_mode"]
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          priority?: number
          product_id: string
          product_variant_id?: string | null
          status?: Database["public"]["Enums"]["product_availability_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          availability_mode?: Database["public"]["Enums"]["product_availability_mode"]
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          priority?: number
          product_id?: string
          product_variant_id?: string | null
          status?: Database["public"]["Enums"]["product_availability_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_availability_profiles_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_availability_profiles_product_variant_id_fkey"
            columns: ["product_variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      product_availability_rules: {
        Row: {
          availability_profile_id: string
          created_at: string
          day_of_week: number | null
          end_date: string | null
          id: string
          metadata: NonNullable<Json>
          quantity: number | null
          rule_type: Database["public"]["Enums"]["product_availability_rule_type"]
          start_date: string | null
          status: Database["public"]["Enums"]["product_availability_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          availability_profile_id: string
          created_at?: string
          day_of_week?: number | null
          end_date?: string | null
          id?: string
          metadata?: NonNullable<Json>
          quantity?: number | null
          rule_type: Database["public"]["Enums"]["product_availability_rule_type"]
          start_date?: string | null
          status?: Database["public"]["Enums"]["product_availability_status"]
          updated_at?: string
        }
        Update: {
          availability_profile_id?: string
          created_at?: string
          day_of_week?: number | null
          end_date?: string | null
          id?: string
          metadata?: NonNullable<Json>
          quantity?: number | null
          rule_type?: Database["public"]["Enums"]["product_availability_rule_type"]
          start_date?: string | null
          status?: Database["public"]["Enums"]["product_availability_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_availability_rules_availability_profile_id_fkey"
            columns: ["availability_profile_id"]
            isOneToOne: false
            referencedRelation: "product_availability_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      product_categories: {
        Row: {
          active: boolean
          code: string
          created_at: string
          description: string | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      product_destinations: {
        Row: {
          created_at: string
          destination_id: string
          is_primary: boolean
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination_id: string
          is_primary?: boolean
          product_id: string
        }
        Update: {
          created_at?: string
          destination_id?: string
          is_primary?: boolean
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_destinations_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_destinations_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_media: {
        Row: {
          created_at: string
          id: string
          is_primary: boolean
          order_index: number
          product_id: string
          title: string | null
          type: Database["public"]["Enums"]["product_media_type"]
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_primary?: boolean
          order_index?: number
          product_id: string
          title?: string | null
          type?: Database["public"]["Enums"]["product_media_type"]
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          is_primary?: boolean
          order_index?: number
          product_id?: string
          title?: string | null
          type?: Database["public"]["Enums"]["product_media_type"]
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_media_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_pricing_profiles: {
        Row: {
          created_at: string
          currency: string
          id: string
          metadata: NonNullable<Json>
          name: string
          priority: number
          product_id: string
          product_variant_id: string | null
          status: Database["public"]["Enums"]["pricing_profile_status"]
          updated_at: string
          user_id: string
          valid_from: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          name: string
          priority?: number
          product_id: string
          product_variant_id?: string | null
          status?: Database["public"]["Enums"]["pricing_profile_status"]
          updated_at?: string
          user_id: string
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          priority?: number
          product_id?: string
          product_variant_id?: string | null
          status?: Database["public"]["Enums"]["pricing_profile_status"]
          updated_at?: string
          user_id?: string
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_pricing_profiles_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_pricing_profiles_product_variant_id_fkey"
            columns: ["product_variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          capacity_max: number | null
          capacity_min: number
          created_at: string
          description: string | null
          duration_minutes: number | null
          id: string
          metadata: NonNullable<Json>
          name: string
          product_id: string
          status: Database["public"]["Enums"]["product_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capacity_max?: number | null
          capacity_min?: number
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          metadata?: NonNullable<Json>
          name: string
          product_id: string
          status?: Database["public"]["Enums"]["product_status"]
          updated_at?: string
        }
        Update: {
          capacity_max?: number | null
          capacity_min?: number
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          product_id?: string
          status?: Database["public"]["Enums"]["product_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category: Database["public"]["Enums"]["product_category"]
          city: string | null
          commercial_origin: Database["public"]["Enums"]["product_commercial_origin"]
          cost_amount: number | null
          country: string | null
          created_at: string
          currency: string
          description: string | null
          external_code: string | null
          external_product_id: string | null
          external_provider_id: string | null
          id: string
          internal_code: string | null
          internal_notes: string | null
          last_synced_at: string | null
          latitude: number | null
          longitude: number | null
          metadata: NonNullable<Json>
          name: string
          organization_id: string
          provider_id: string | null
          sale_amount: number | null
          seller_commission_fixed: number | null
          seller_commission_pct: number | null
          sharing_declared_at: string | null
          sharing_declared_by: string | null
          short_description: string | null
          source_type: Database["public"]["Enums"]["product_source_type"]
          state: string | null
          status: Database["public"]["Enums"]["product_status"]
          updated_at: string
          user_id: string
          video_url: string | null
          visibility: Database["public"]["Enums"]["product_visibility"]
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["product_category"]
          city?: string | null
          commercial_origin?: Database["public"]["Enums"]["product_commercial_origin"]
          cost_amount?: number | null
          country?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          external_code?: string | null
          external_product_id?: string | null
          external_provider_id?: string | null
          id?: string
          internal_code?: string | null
          internal_notes?: string | null
          last_synced_at?: string | null
          latitude?: number | null
          longitude?: number | null
          metadata?: NonNullable<Json>
          name: string
          organization_id: string
          provider_id?: string | null
          sale_amount?: number | null
          seller_commission_fixed?: number | null
          seller_commission_pct?: number | null
          sharing_declared_at?: string | null
          sharing_declared_by?: string | null
          short_description?: string | null
          source_type?: Database["public"]["Enums"]["product_source_type"]
          state?: string | null
          status?: Database["public"]["Enums"]["product_status"]
          updated_at?: string
          user_id?: string
          video_url?: string | null
          visibility?: Database["public"]["Enums"]["product_visibility"]
        }
        Update: {
          category?: Database["public"]["Enums"]["product_category"]
          city?: string | null
          commercial_origin?: Database["public"]["Enums"]["product_commercial_origin"]
          cost_amount?: number | null
          country?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          external_code?: string | null
          external_product_id?: string | null
          external_provider_id?: string | null
          id?: string
          internal_code?: string | null
          internal_notes?: string | null
          last_synced_at?: string | null
          latitude?: number | null
          longitude?: number | null
          metadata?: NonNullable<Json>
          name?: string
          organization_id?: string
          provider_id?: string | null
          sale_amount?: number | null
          seller_commission_fixed?: number | null
          seller_commission_pct?: number | null
          sharing_declared_at?: string | null
          sharing_declared_by?: string | null
          short_description?: string | null
          source_type?: Database["public"]["Enums"]["product_source_type"]
          state?: string | null
          status?: Database["public"]["Enums"]["product_status"]
          updated_at?: string
          user_id?: string
          video_url?: string | null
          visibility?: Database["public"]["Enums"]["product_visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "products_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          agency_name: string | null
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          status: Database["public"]["Enums"]["account_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_name?: string | null
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          phone?: string | null
          status?: Database["public"]["Enums"]["account_status"]
          updated_at?: string
        }
        Update: {
          agency_name?: string | null
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          status?: Database["public"]["Enums"]["account_status"]
          updated_at?: string
        }
        Relationships: []
      }
      promotions: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          organization_id: string | null
          title: string
          updated_at: string
          valid_from: string | null
          valid_to: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          organization_id?: string | null
          title: string
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          organization_id?: string | null
          title?: string
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "promotions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_evaluations: {
        Row: {
          compliance: number
          created_at: string
          id: string
          internal_rating: number
          notes: string | null
          provider_id: string
          punctuality: number
          quality: number
          response_time: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          compliance?: number
          created_at?: string
          id?: string
          internal_rating?: number
          notes?: string | null
          provider_id: string
          punctuality?: number
          quality?: number
          response_time?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          compliance?: number
          created_at?: string
          id?: string
          internal_rating?: number
          notes?: string | null
          provider_id?: string
          punctuality?: number
          quality?: number
          response_time?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_evaluations_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_preferences: {
        Row: {
          active: boolean
          created_at: string
          id: string
          organization_id: string
          preference_type: Database["public"]["Enums"]["provider_preference_type"]
          provider_id: string | null
          updated_at: string
          user_id: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          organization_id: string
          preference_type: Database["public"]["Enums"]["provider_preference_type"]
          provider_id?: string | null
          updated_at?: string
          user_id?: string
          value?: NonNullable<Json>
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          organization_id?: string
          preference_type?: Database["public"]["Enums"]["provider_preference_type"]
          provider_id?: string | null
          updated_at?: string
          user_id?: string
          value?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "provider_preferences_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_preferences_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_search_sources: {
        Row: {
          active: boolean
          configuration: NonNullable<Json>
          created_at: string
          id: string
          organization_id: string | null
          priority: number
          provider_id: string | null
          source_type: Database["public"]["Enums"]["search_source_type"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          configuration?: NonNullable<Json>
          created_at?: string
          id?: string
          organization_id?: string | null
          priority?: number
          provider_id?: string | null
          source_type?: Database["public"]["Enums"]["search_source_type"]
          updated_at?: string
          user_id?: string
        }
        Update: {
          active?: boolean
          configuration?: NonNullable<Json>
          created_at?: string
          id?: string
          organization_id?: string | null
          priority?: number
          provider_id?: string | null
          source_type?: Database["public"]["Enums"]["search_source_type"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_search_sources_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_search_sources_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      providers: {
        Row: {
          address: string | null
          city: string | null
          contact_name: string | null
          country: string | null
          created_at: string
          email: string | null
          id: string
          is_company: boolean
          legal_name: string | null
          notes: string | null
          operation_mode: Database["public"]["Enums"]["provider_operation_mode"]
          organization_id: string | null
          phone: string | null
          provider_type: Database["public"]["Enums"]["provider_type"]
          source_kind: Database["public"]["Enums"]["provider_source_kind"]
          state: string | null
          status: Database["public"]["Enums"]["provider_status"]
          tax_condition: string | null
          tax_id: string | null
          trade_name: string
          updated_at: string
          user_id: string
          website: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_company?: boolean
          legal_name?: string | null
          notes?: string | null
          operation_mode?: Database["public"]["Enums"]["provider_operation_mode"]
          organization_id?: string | null
          phone?: string | null
          provider_type?: Database["public"]["Enums"]["provider_type"]
          source_kind?: Database["public"]["Enums"]["provider_source_kind"]
          state?: string | null
          status?: Database["public"]["Enums"]["provider_status"]
          tax_condition?: string | null
          tax_id?: string | null
          trade_name: string
          updated_at?: string
          user_id: string
          website?: string | null
          whatsapp?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_company?: boolean
          legal_name?: string | null
          notes?: string | null
          operation_mode?: Database["public"]["Enums"]["provider_operation_mode"]
          organization_id?: string | null
          phone?: string | null
          provider_type?: Database["public"]["Enums"]["provider_type"]
          source_kind?: Database["public"]["Enums"]["provider_source_kind"]
          state?: string | null
          status?: Database["public"]["Enums"]["provider_status"]
          tax_condition?: string | null
          tax_id?: string | null
          trade_name?: string
          updated_at?: string
          user_id?: string
          website?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "providers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      quotation_history: {
        Row: {
          action: string
          actor_id: string | null
          changes: NonNullable<Json>
          created_at: string
          id: string
          owner_id: string
          quotation_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          owner_id: string
          quotation_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          owner_id?: string
          quotation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quotation_history_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "quotations"
            referencedColumns: ["id"]
          },
        ]
      }
      quotation_items: {
        Row: {
          category: Database["public"]["Enums"]["quotation_item_category"]
          created_at: string
          description: string | null
          destination: string | null
          details: NonNullable<Json>
          end_date: string | null
          id: string
          notes: string | null
          origin: string | null
          pax_count: number | null
          position: number
          provider_name: string | null
          quantity: number
          quotation_id: string
          service_date: string | null
          taxes: number
          time_label: string | null
          title: string
          unit_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: Database["public"]["Enums"]["quotation_item_category"]
          created_at?: string
          description?: string | null
          destination?: string | null
          details?: NonNullable<Json>
          end_date?: string | null
          id?: string
          notes?: string | null
          origin?: string | null
          pax_count?: number | null
          position?: number
          provider_name?: string | null
          quantity?: number
          quotation_id: string
          service_date?: string | null
          taxes?: number
          time_label?: string | null
          title: string
          unit_amount?: number
          updated_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["quotation_item_category"]
          created_at?: string
          description?: string | null
          destination?: string | null
          details?: NonNullable<Json>
          end_date?: string | null
          id?: string
          notes?: string | null
          origin?: string | null
          pax_count?: number | null
          position?: number
          provider_name?: string | null
          quantity?: number
          quotation_id?: string
          service_date?: string | null
          taxes?: number
          time_label?: string | null
          title?: string
          unit_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "quotation_items_quotation_id_fkey"
            columns: ["quotation_id"]
            isOneToOne: false
            referencedRelation: "quotations"
            referencedColumns: ["id"]
          },
        ]
      }
      quotations: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          accommodation_address: string | null
          accommodation_catalog_product_id: string | null
          accommodation_description: string | null
          accommodation_name: string | null
          accommodation_services: string | null
          accommodation_unit_id: string | null
          archived: boolean
          cancellation_policy: string | null
          client_id: string | null
          client_responded_at: string | null
          client_response_channel: string | null
          client_response_note: string | null
          created_at: string
          currency: string
          destination: string | null
          exchange_rate: number | null
          expired_at: string | null
          expires_at: string | null
          guest_email: string | null
          guest_first_name: string | null
          guest_last_name: string | null
          guest_whatsapp: string | null
          id: string
          images: string[]
          lead_id: string | null
          nights: number | null
          notes: string | null
          opportunity_id: string | null
          organization_id: string
          other_charges: number | null
          package_template_id: string | null
          pax_count: number | null
          payment_methods: string[]
          price_per_night: number | null
          promotion_id: string | null
          promotion_text: string | null
          promotion_title: string | null
          promotions: NonNullable<Json>
          quotation_number: string
          recommendation_interests: NonNullable<Json>
          recommendations: NonNullable<Json>
          rejected_at: string | null
          rejected_by: string | null
          sent_at: string | null
          sent_by: string | null
          share_token: string
          smart_quote_id: string | null
          status: Database["public"]["Enums"]["quotation_status"]
          taxes: number | null
          title: string
          total_amount: number | null
          travel_end: string | null
          travel_start: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          accommodation_address?: string | null
          accommodation_catalog_product_id?: string | null
          accommodation_description?: string | null
          accommodation_name?: string | null
          accommodation_services?: string | null
          accommodation_unit_id?: string | null
          archived?: boolean
          cancellation_policy?: string | null
          client_id?: string | null
          client_responded_at?: string | null
          client_response_channel?: string | null
          client_response_note?: string | null
          created_at?: string
          currency?: string
          destination?: string | null
          exchange_rate?: number | null
          expired_at?: string | null
          expires_at?: string | null
          guest_email?: string | null
          guest_first_name?: string | null
          guest_last_name?: string | null
          guest_whatsapp?: string | null
          id?: string
          images?: string[]
          lead_id?: string | null
          nights?: number | null
          notes?: string | null
          opportunity_id?: string | null
          organization_id: string
          other_charges?: number | null
          package_template_id?: string | null
          pax_count?: number | null
          payment_methods?: string[]
          price_per_night?: number | null
          promotion_id?: string | null
          promotion_text?: string | null
          promotion_title?: string | null
          promotions?: NonNullable<Json>
          quotation_number?: string
          recommendation_interests?: NonNullable<Json>
          recommendations?: NonNullable<Json>
          rejected_at?: string | null
          rejected_by?: string | null
          sent_at?: string | null
          sent_by?: string | null
          share_token?: string
          smart_quote_id?: string | null
          status?: Database["public"]["Enums"]["quotation_status"]
          taxes?: number | null
          title: string
          total_amount?: number | null
          travel_end?: string | null
          travel_start?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          accommodation_address?: string | null
          accommodation_catalog_product_id?: string | null
          accommodation_description?: string | null
          accommodation_name?: string | null
          accommodation_services?: string | null
          accommodation_unit_id?: string | null
          archived?: boolean
          cancellation_policy?: string | null
          client_id?: string | null
          client_responded_at?: string | null
          client_response_channel?: string | null
          client_response_note?: string | null
          created_at?: string
          currency?: string
          destination?: string | null
          exchange_rate?: number | null
          expired_at?: string | null
          expires_at?: string | null
          guest_email?: string | null
          guest_first_name?: string | null
          guest_last_name?: string | null
          guest_whatsapp?: string | null
          id?: string
          images?: string[]
          lead_id?: string | null
          nights?: number | null
          notes?: string | null
          opportunity_id?: string | null
          organization_id?: string
          other_charges?: number | null
          package_template_id?: string | null
          pax_count?: number | null
          payment_methods?: string[]
          price_per_night?: number | null
          promotion_id?: string | null
          promotion_text?: string | null
          promotion_title?: string | null
          promotions?: NonNullable<Json>
          quotation_number?: string
          recommendation_interests?: NonNullable<Json>
          recommendations?: NonNullable<Json>
          rejected_at?: string | null
          rejected_by?: string | null
          sent_at?: string | null
          sent_by?: string | null
          share_token?: string
          smart_quote_id?: string | null
          status?: Database["public"]["Enums"]["quotation_status"]
          taxes?: number | null
          title?: string
          total_amount?: number | null
          travel_end?: string | null
          travel_start?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quotations_accommodation_catalog_product_id_fkey"
            columns: ["accommodation_catalog_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotations_accommodation_unit_id_fkey"
            columns: ["accommodation_unit_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotations_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotations_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotations_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotations_package_template_id_fkey"
            columns: ["package_template_id"]
            isOneToOne: false
            referencedRelation: "package_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotations_promotion_id_fkey"
            columns: ["promotion_id"]
            isOneToOne: false
            referencedRelation: "promotions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotations_smart_quote_id_fkey"
            columns: ["smart_quote_id"]
            isOneToOne: false
            referencedRelation: "smart_quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      resource_availability_log: {
        Row: {
          actor_id: string | null
          created_at: string
          from_availability:
            | Database["public"]["Enums"]["resource_availability"]
            | null
          id: string
          note: string | null
          owner_id: string
          resource_id: string
          to_availability: Database["public"]["Enums"]["resource_availability"]
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          from_availability?:
            | Database["public"]["Enums"]["resource_availability"]
            | null
          id?: string
          note?: string | null
          owner_id: string
          resource_id: string
          to_availability: Database["public"]["Enums"]["resource_availability"]
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          from_availability?:
            | Database["public"]["Enums"]["resource_availability"]
            | null
          id?: string
          note?: string | null
          owner_id?: string
          resource_id?: string
          to_availability?: Database["public"]["Enums"]["resource_availability"]
        }
        Relationships: [
          {
            foreignKeyName: "resource_availability_log_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      resource_extra_links: {
        Row: {
          created_at: string
          currency: string
          extra_cost: number | null
          extra_id: string
          id: string
          is_included: boolean
          notes: string | null
          quantity: number
          resource_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          extra_cost?: number | null
          extra_id: string
          id?: string
          is_included?: boolean
          notes?: string | null
          quantity?: number
          resource_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          extra_cost?: number | null
          extra_id?: string
          id?: string
          is_included?: boolean
          notes?: string | null
          quantity?: number
          resource_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "resource_extra_links_extra_id_fkey"
            columns: ["extra_id"]
            isOneToOne: false
            referencedRelation: "resource_extras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resource_extra_links_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      resource_extras: {
        Row: {
          cost: number | null
          created_at: string
          currency: string
          description: string | null
          id: string
          is_included: boolean
          name: string
          price: number | null
          quantity_available: number | null
          record_status: Database["public"]["Enums"]["record_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          is_included?: boolean
          name: string
          price?: number | null
          quantity_available?: number | null
          record_status?: Database["public"]["Enums"]["record_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          cost?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          is_included?: boolean
          name?: string
          price?: number | null
          quantity_available?: number | null
          record_status?: Database["public"]["Enums"]["record_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      resources: {
        Row: {
          address: string | null
          advance_notice_hours: number | null
          agent_id: string | null
          availability: Database["public"]["Enums"]["resource_availability"]
          base_city: string | null
          cabin_luggage_capacity: number | null
          category: Database["public"]["Enums"]["resource_category"]
          cities_served: string[]
          company_id: string | null
          contact_name: string | null
          country: string | null
          coverage_scope: string | null
          created_at: string
          description: string | null
          destinations: string[]
          driver_first_name: string | null
          driver_last_name: string | null
          driver_user_id: string | null
          dropoff_location: string | null
          email: string | null
          geo_radius_km: number | null
          has_air_conditioning: boolean
          id: string
          is_accessible: boolean
          kind: Database["public"]["Enums"]["company_kind"]
          large_luggage_capacity: number | null
          latitude: number | null
          longitude: number | null
          luggage_capacity: number | null
          main_zone: string | null
          max_distance_km: number | null
          meeting_point: string | null
          name: string
          notes: string | null
          operating_limit: number | null
          operating_zone: string | null
          organization_id: string | null
          owner_company_id: string | null
          owner_name: string | null
          owner_type: Database["public"]["Enums"]["resource_owner_type"]
          pax_capacity: number | null
          pickup_location: string | null
          postal_code: string | null
          provider_id: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          rental_deposit_amount: number | null
          rental_deposit_currency: string
          rental_extra_km_cost: number | null
          rental_fuel_policy: string | null
          rental_included_km: number | null
          rental_license_required: string | null
          rental_min_age: number | null
          rental_requires_driver: boolean
          rental_vehicle_condition: string | null
          requires_advance_booking: boolean
          resource_class: Database["public"]["Enums"]["resource_class"]
          self_drive: boolean
          specialties: string[]
          state: string | null
          subtype: string | null
          tourist_zones: string[]
          transport_service_types: Database["public"]["Enums"]["transport_service_type"][]
          unit_count: number | null
          updated_at: string
          user_id: string
          vehicle_brand: string | null
          vehicle_color: string | null
          vehicle_fuel: string | null
          vehicle_model: string | null
          vehicle_notes: string | null
          vehicle_plate: string | null
          vehicle_transmission: string | null
          vehicle_type: Database["public"]["Enums"]["vehicle_type"] | null
          vehicle_version: string | null
          vehicle_year: number | null
          whatsapp: string | null
          zones: string[]
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          advance_notice_hours?: number | null
          agent_id?: string | null
          availability?: Database["public"]["Enums"]["resource_availability"]
          base_city?: string | null
          cabin_luggage_capacity?: number | null
          category?: Database["public"]["Enums"]["resource_category"]
          cities_served?: string[]
          company_id?: string | null
          contact_name?: string | null
          country?: string | null
          coverage_scope?: string | null
          created_at?: string
          description?: string | null
          destinations?: string[]
          driver_first_name?: string | null
          driver_last_name?: string | null
          driver_user_id?: string | null
          dropoff_location?: string | null
          email?: string | null
          geo_radius_km?: number | null
          has_air_conditioning?: boolean
          id?: string
          is_accessible?: boolean
          kind?: Database["public"]["Enums"]["company_kind"]
          large_luggage_capacity?: number | null
          latitude?: number | null
          longitude?: number | null
          luggage_capacity?: number | null
          main_zone?: string | null
          max_distance_km?: number | null
          meeting_point?: string | null
          name: string
          notes?: string | null
          operating_limit?: number | null
          operating_zone?: string | null
          organization_id?: string | null
          owner_company_id?: string | null
          owner_name?: string | null
          owner_type?: Database["public"]["Enums"]["resource_owner_type"]
          pax_capacity?: number | null
          pickup_location?: string | null
          postal_code?: string | null
          provider_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          rental_deposit_amount?: number | null
          rental_deposit_currency?: string
          rental_extra_km_cost?: number | null
          rental_fuel_policy?: string | null
          rental_included_km?: number | null
          rental_license_required?: string | null
          rental_min_age?: number | null
          rental_requires_driver?: boolean
          rental_vehicle_condition?: string | null
          requires_advance_booking?: boolean
          resource_class?: Database["public"]["Enums"]["resource_class"]
          self_drive?: boolean
          specialties?: string[]
          state?: string | null
          subtype?: string | null
          tourist_zones?: string[]
          transport_service_types?: Database["public"]["Enums"]["transport_service_type"][]
          unit_count?: number | null
          updated_at?: string
          user_id: string
          vehicle_brand?: string | null
          vehicle_color?: string | null
          vehicle_fuel?: string | null
          vehicle_model?: string | null
          vehicle_notes?: string | null
          vehicle_plate?: string | null
          vehicle_transmission?: string | null
          vehicle_type?: Database["public"]["Enums"]["vehicle_type"] | null
          vehicle_version?: string | null
          vehicle_year?: number | null
          whatsapp?: string | null
          zones?: string[]
        }
        Update: {
          address?: string | null
          advance_notice_hours?: number | null
          agent_id?: string | null
          availability?: Database["public"]["Enums"]["resource_availability"]
          base_city?: string | null
          cabin_luggage_capacity?: number | null
          category?: Database["public"]["Enums"]["resource_category"]
          cities_served?: string[]
          company_id?: string | null
          contact_name?: string | null
          country?: string | null
          coverage_scope?: string | null
          created_at?: string
          description?: string | null
          destinations?: string[]
          driver_first_name?: string | null
          driver_last_name?: string | null
          driver_user_id?: string | null
          dropoff_location?: string | null
          email?: string | null
          geo_radius_km?: number | null
          has_air_conditioning?: boolean
          id?: string
          is_accessible?: boolean
          kind?: Database["public"]["Enums"]["company_kind"]
          large_luggage_capacity?: number | null
          latitude?: number | null
          longitude?: number | null
          luggage_capacity?: number | null
          main_zone?: string | null
          max_distance_km?: number | null
          meeting_point?: string | null
          name?: string
          notes?: string | null
          operating_limit?: number | null
          operating_zone?: string | null
          organization_id?: string | null
          owner_company_id?: string | null
          owner_name?: string | null
          owner_type?: Database["public"]["Enums"]["resource_owner_type"]
          pax_capacity?: number | null
          pickup_location?: string | null
          postal_code?: string | null
          provider_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          rental_deposit_amount?: number | null
          rental_deposit_currency?: string
          rental_extra_km_cost?: number | null
          rental_fuel_policy?: string | null
          rental_included_km?: number | null
          rental_license_required?: string | null
          rental_min_age?: number | null
          rental_requires_driver?: boolean
          rental_vehicle_condition?: string | null
          requires_advance_booking?: boolean
          resource_class?: Database["public"]["Enums"]["resource_class"]
          self_drive?: boolean
          specialties?: string[]
          state?: string | null
          subtype?: string | null
          tourist_zones?: string[]
          transport_service_types?: Database["public"]["Enums"]["transport_service_type"][]
          unit_count?: number | null
          updated_at?: string
          user_id?: string
          vehicle_brand?: string | null
          vehicle_color?: string | null
          vehicle_fuel?: string | null
          vehicle_model?: string | null
          vehicle_notes?: string | null
          vehicle_plate?: string | null
          vehicle_transmission?: string | null
          vehicle_type?: Database["public"]["Enums"]["vehicle_type"] | null
          vehicle_version?: string | null
          vehicle_year?: number | null
          whatsapp?: string | null
          zones?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "resources_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resources_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resources_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resources_owner_company_id_fkey"
            columns: ["owner_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resources_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      search_items: {
        Row: {
          created_at: string
          id: string
          metadata: NonNullable<Json>
          quantity: number
          search_request_id: string
          service_category: Database["public"]["Enums"]["search_service_category"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          quantity?: number
          search_request_id: string
          service_category: Database["public"]["Enums"]["search_service_category"]
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          quantity?: number
          search_request_id?: string
          service_category?: Database["public"]["Enums"]["search_service_category"]
        }
        Relationships: [
          {
            foreignKeyName: "search_items_search_request_id_fkey"
            columns: ["search_request_id"]
            isOneToOne: false
            referencedRelation: "search_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      search_requests: {
        Row: {
          adults: number
          agent_id: string | null
          children: number
          created_at: string
          destination_city: string | null
          destination_country: string | null
          destination_state: string | null
          end_date: string | null
          id: string
          infants: number
          organization_id: string | null
          passengers_metadata: NonNullable<Json>
          request_type: Database["public"]["Enums"]["search_request_type"]
          start_date: string | null
          status: Database["public"]["Enums"]["search_request_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          adults?: number
          agent_id?: string | null
          children?: number
          created_at?: string
          destination_city?: string | null
          destination_country?: string | null
          destination_state?: string | null
          end_date?: string | null
          id?: string
          infants?: number
          organization_id?: string | null
          passengers_metadata?: NonNullable<Json>
          request_type?: Database["public"]["Enums"]["search_request_type"]
          start_date?: string | null
          status?: Database["public"]["Enums"]["search_request_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          adults?: number
          agent_id?: string | null
          children?: number
          created_at?: string
          destination_city?: string | null
          destination_country?: string | null
          destination_state?: string | null
          end_date?: string | null
          id?: string
          infants?: number
          organization_id?: string | null
          passengers_metadata?: NonNullable<Json>
          request_type?: Database["public"]["Enums"]["search_request_type"]
          start_date?: string | null
          status?: Database["public"]["Enums"]["search_request_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "search_requests_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "search_requests_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      search_result_components: {
        Row: {
          amount: number | null
          component_type: Database["public"]["Enums"]["search_component_type"]
          created_at: string
          currency: string | null
          id: string
          metadata: NonNullable<Json>
          product_id: string | null
          quantity: number
          search_result_id: string
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          component_type: Database["public"]["Enums"]["search_component_type"]
          created_at?: string
          currency?: string | null
          id?: string
          metadata?: NonNullable<Json>
          product_id?: string | null
          quantity?: number
          search_result_id: string
          variant_id?: string | null
        }
        Update: {
          amount?: number | null
          component_type?: Database["public"]["Enums"]["search_component_type"]
          created_at?: string
          currency?: string | null
          id?: string
          metadata?: NonNullable<Json>
          product_id?: string | null
          quantity?: number
          search_result_id?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "search_result_components_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "search_result_components_search_result_id_fkey"
            columns: ["search_result_id"]
            isOneToOne: false
            referencedRelation: "search_results"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "search_result_components_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      search_results: {
        Row: {
          availability_status: Database["public"]["Enums"]["search_availability_status"]
          created_at: string
          currency: string | null
          estimated_amount: number | null
          id: string
          metadata: NonNullable<Json>
          organization_id: string | null
          pricing_status: Database["public"]["Enums"]["search_pricing_status"]
          priority: number
          product_id: string | null
          product_variant_id: string | null
          provider_id: string | null
          search_request_id: string
          source_type: Database["public"]["Enums"]["search_source_type"]
        }
        ComputedFields: never
        Insert: {
          availability_status?: Database["public"]["Enums"]["search_availability_status"]
          created_at?: string
          currency?: string | null
          estimated_amount?: number | null
          id?: string
          metadata?: NonNullable<Json>
          organization_id?: string | null
          pricing_status?: Database["public"]["Enums"]["search_pricing_status"]
          priority?: number
          product_id?: string | null
          product_variant_id?: string | null
          provider_id?: string | null
          search_request_id: string
          source_type?: Database["public"]["Enums"]["search_source_type"]
        }
        Update: {
          availability_status?: Database["public"]["Enums"]["search_availability_status"]
          created_at?: string
          currency?: string | null
          estimated_amount?: number | null
          id?: string
          metadata?: NonNullable<Json>
          organization_id?: string | null
          pricing_status?: Database["public"]["Enums"]["search_pricing_status"]
          priority?: number
          product_id?: string | null
          product_variant_id?: string | null
          provider_id?: string | null
          search_request_id?: string
          source_type?: Database["public"]["Enums"]["search_source_type"]
        }
        Relationships: [
          {
            foreignKeyName: "search_results_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "search_results_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "search_results_product_variant_id_fkey"
            columns: ["product_variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "search_results_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "search_results_search_request_id_fkey"
            columns: ["search_request_id"]
            isOneToOne: false
            referencedRelation: "search_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      service_availability: {
        Row: {
          availability_date: string
          availability_type: Database["public"]["Enums"]["availability_quantity_type"]
          available_quantity: number | null
          available_units: number
          booking_cutoff_hours: number | null
          created_at: string
          end_time: string | null
          id: string
          maximum_quantity: number | null
          metadata: NonNullable<Json>
          minimum_quantity: number | null
          notes: string | null
          organization_id: string | null
          owner_id: string
          product_id: string | null
          product_variant_id: string | null
          reserved_units: number
          service_id: string | null
          start_time: string | null
          status: Database["public"]["Enums"]["availability_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          availability_date: string
          availability_type?: Database["public"]["Enums"]["availability_quantity_type"]
          available_quantity?: number | null
          available_units?: number
          booking_cutoff_hours?: number | null
          created_at?: string
          end_time?: string | null
          id?: string
          maximum_quantity?: number | null
          metadata?: NonNullable<Json>
          minimum_quantity?: number | null
          notes?: string | null
          organization_id?: string | null
          owner_id: string
          product_id?: string | null
          product_variant_id?: string | null
          reserved_units?: number
          service_id?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["availability_status"]
          updated_at?: string
        }
        Update: {
          availability_date?: string
          availability_type?: Database["public"]["Enums"]["availability_quantity_type"]
          available_quantity?: number | null
          available_units?: number
          booking_cutoff_hours?: number | null
          created_at?: string
          end_time?: string | null
          id?: string
          maximum_quantity?: number | null
          metadata?: NonNullable<Json>
          minimum_quantity?: number | null
          notes?: string | null
          organization_id?: string | null
          owner_id?: string
          product_id?: string | null
          product_variant_id?: string | null
          reserved_units?: number
          service_id?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["availability_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_availability_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_availability_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_availability_product_variant_id_fkey"
            columns: ["product_variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_quote_items: {
        Row: {
          availability_snapshot: NonNullable<Json>
          created_at: string
          currency: string | null
          description: string | null
          id: string
          item_type: Database["public"]["Enums"]["smart_quote_item_type"]
          package_id: string | null
          pricing_snapshot: NonNullable<Json>
          product_id: string | null
          product_variant_id: string | null
          quantity: number
          smart_quote_id: string
          title: string
          total_amount: number
          unit_amount: number
        }
        ComputedFields: never
        Insert: {
          availability_snapshot?: NonNullable<Json>
          created_at?: string
          currency?: string | null
          description?: string | null
          id?: string
          item_type?: Database["public"]["Enums"]["smart_quote_item_type"]
          package_id?: string | null
          pricing_snapshot?: NonNullable<Json>
          product_id?: string | null
          product_variant_id?: string | null
          quantity?: number
          smart_quote_id: string
          title: string
          total_amount?: number
          unit_amount?: number
        }
        Update: {
          availability_snapshot?: NonNullable<Json>
          created_at?: string
          currency?: string | null
          description?: string | null
          id?: string
          item_type?: Database["public"]["Enums"]["smart_quote_item_type"]
          package_id?: string | null
          pricing_snapshot?: NonNullable<Json>
          product_id?: string | null
          product_variant_id?: string | null
          quantity?: number
          smart_quote_id?: string
          title?: string
          total_amount?: number
          unit_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "smart_quote_items_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "package_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quote_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quote_items_product_variant_id_fkey"
            columns: ["product_variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quote_items_smart_quote_id_fkey"
            columns: ["smart_quote_id"]
            isOneToOne: false
            referencedRelation: "smart_quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_quote_pricing: {
        Row: {
          base_amount: number
          calculated_amount: number
          calculation_metadata: NonNullable<Json>
          created_at: string
          currency: string | null
          id: string
          passenger_type: string | null
          pricing_profile_id: string | null
          pricing_rule_id: string | null
          quantity: number
          smart_quote_item_id: string
        }
        ComputedFields: never
        Insert: {
          base_amount?: number
          calculated_amount?: number
          calculation_metadata?: NonNullable<Json>
          created_at?: string
          currency?: string | null
          id?: string
          passenger_type?: string | null
          pricing_profile_id?: string | null
          pricing_rule_id?: string | null
          quantity?: number
          smart_quote_item_id: string
        }
        Update: {
          base_amount?: number
          calculated_amount?: number
          calculation_metadata?: NonNullable<Json>
          created_at?: string
          currency?: string | null
          id?: string
          passenger_type?: string | null
          pricing_profile_id?: string | null
          pricing_rule_id?: string | null
          quantity?: number
          smart_quote_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "smart_quote_pricing_pricing_profile_id_fkey"
            columns: ["pricing_profile_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quote_pricing_pricing_rule_id_fkey"
            columns: ["pricing_rule_id"]
            isOneToOne: false
            referencedRelation: "pricing_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quote_pricing_smart_quote_item_id_fkey"
            columns: ["smart_quote_item_id"]
            isOneToOne: false
            referencedRelation: "smart_quote_items"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_quote_sources: {
        Row: {
          created_at: string
          id: string
          metadata: NonNullable<Json>
          organization_id: string | null
          provider_id: string | null
          smart_quote_id: string
          source_type: Database["public"]["Enums"]["smart_quote_source_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          organization_id?: string | null
          provider_id?: string | null
          smart_quote_id: string
          source_type?: Database["public"]["Enums"]["smart_quote_source_type"]
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          organization_id?: string | null
          provider_id?: string | null
          smart_quote_id?: string
          source_type?: Database["public"]["Enums"]["smart_quote_source_type"]
        }
        Relationships: [
          {
            foreignKeyName: "smart_quote_sources_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quote_sources_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quote_sources_smart_quote_id_fkey"
            columns: ["smart_quote_id"]
            isOneToOne: false
            referencedRelation: "smart_quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_quote_versions: {
        Row: {
          created_at: string
          created_by: string | null
          currency: string | null
          id: string
          reason: string | null
          smart_quote_id: string
          snapshot: NonNullable<Json>
          status: Database["public"]["Enums"]["smart_quote_version_status"]
          total_amount: number
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          currency?: string | null
          id?: string
          reason?: string | null
          smart_quote_id: string
          snapshot?: NonNullable<Json>
          status?: Database["public"]["Enums"]["smart_quote_version_status"]
          total_amount?: number
          version?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          currency?: string | null
          id?: string
          reason?: string | null
          smart_quote_id?: string
          snapshot?: NonNullable<Json>
          status?: Database["public"]["Enums"]["smart_quote_version_status"]
          total_amount?: number
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "smart_quote_versions_smart_quote_id_fkey"
            columns: ["smart_quote_id"]
            isOneToOne: false
            referencedRelation: "smart_quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_quotes: {
        Row: {
          acceptance_email_sent_at: string | null
          agent_id: string | null
          client_id: string | null
          client_responded_at: string | null
          client_response_channel: string | null
          client_response_note: string | null
          created_at: string
          currency: string
          destination_city: string | null
          destination_country: string | null
          destination_state: string | null
          end_date: string | null
          id: string
          notes: string | null
          opportunity_id: string | null
          organization_id: string | null
          passengers_metadata: NonNullable<Json>
          share_expires_at: string | null
          share_token: string | null
          shared_at: string | null
          snapshot: NonNullable<Json>
          source: Database["public"]["Enums"]["smart_quote_source"]
          start_date: string | null
          status: Database["public"]["Enums"]["smart_quote_status"]
          title: string
          total_amount: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acceptance_email_sent_at?: string | null
          agent_id?: string | null
          client_id?: string | null
          client_responded_at?: string | null
          client_response_channel?: string | null
          client_response_note?: string | null
          created_at?: string
          currency?: string
          destination_city?: string | null
          destination_country?: string | null
          destination_state?: string | null
          end_date?: string | null
          id?: string
          notes?: string | null
          opportunity_id?: string | null
          organization_id?: string | null
          passengers_metadata?: NonNullable<Json>
          share_expires_at?: string | null
          share_token?: string | null
          shared_at?: string | null
          snapshot?: NonNullable<Json>
          source?: Database["public"]["Enums"]["smart_quote_source"]
          start_date?: string | null
          status?: Database["public"]["Enums"]["smart_quote_status"]
          title: string
          total_amount?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          acceptance_email_sent_at?: string | null
          agent_id?: string | null
          client_id?: string | null
          client_responded_at?: string | null
          client_response_channel?: string | null
          client_response_note?: string | null
          created_at?: string
          currency?: string
          destination_city?: string | null
          destination_country?: string | null
          destination_state?: string | null
          end_date?: string | null
          id?: string
          notes?: string | null
          opportunity_id?: string | null
          organization_id?: string | null
          passengers_metadata?: NonNullable<Json>
          share_expires_at?: string | null
          share_token?: string | null
          shared_at?: string | null
          snapshot?: NonNullable<Json>
          source?: Database["public"]["Enums"]["smart_quote_source"]
          start_date?: string | null
          status?: Database["public"]["Enums"]["smart_quote_status"]
          title?: string
          total_amount?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "smart_quotes_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quotes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quotes_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_quotes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      tariff_plans: {
        Row: {
          created_at: string
          currency: string
          description: string | null
          id: string
          notes: string | null
          organization_id: string | null
          priority: number
          provider_id: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          resource_id: string | null
          service_kind:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          status: Database["public"]["Enums"]["tariff_status"]
          title: string
          transport_service_type:
            | Database["public"]["Enums"]["transport_service_type"]
            | null
          updated_at: string
          user_id: string
          valid_from: string | null
          valid_until: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          notes?: string | null
          organization_id?: string | null
          priority?: number
          provider_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          resource_id?: string | null
          service_kind?:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          status?: Database["public"]["Enums"]["tariff_status"]
          title: string
          transport_service_type?:
            | Database["public"]["Enums"]["transport_service_type"]
            | null
          updated_at?: string
          user_id: string
          valid_from?: string | null
          valid_until?: string | null
          version?: number
        }
        Update: {
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          notes?: string | null
          organization_id?: string | null
          priority?: number
          provider_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          resource_id?: string | null
          service_kind?:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          status?: Database["public"]["Enums"]["tariff_status"]
          title?: string
          transport_service_type?:
            | Database["public"]["Enums"]["transport_service_type"]
            | null
          updated_at?: string
          user_id?: string
          valid_from?: string | null
          valid_until?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "tariff_plans_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tariff_plans_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tariff_plans_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      tariff_rule_conditions: {
        Row: {
          condition_type: Database["public"]["Enums"]["tariff_condition_type"]
          created_at: string
          id: string
          is_restriction: boolean
          notes: string | null
          operator: string
          priority: number
          record_status: Database["public"]["Enums"]["record_status"]
          rule_id: string
          status: Database["public"]["Enums"]["tariff_status"]
          updated_at: string
          user_id: string
          value_json: NonNullable<Json>
          value_numeric: number | null
          value_text: string | null
        }
        ComputedFields: never
        Insert: {
          condition_type: Database["public"]["Enums"]["tariff_condition_type"]
          created_at?: string
          id?: string
          is_restriction?: boolean
          notes?: string | null
          operator?: string
          priority?: number
          record_status?: Database["public"]["Enums"]["record_status"]
          rule_id: string
          status?: Database["public"]["Enums"]["tariff_status"]
          updated_at?: string
          user_id: string
          value_json?: NonNullable<Json>
          value_numeric?: number | null
          value_text?: string | null
        }
        Update: {
          condition_type?: Database["public"]["Enums"]["tariff_condition_type"]
          created_at?: string
          id?: string
          is_restriction?: boolean
          notes?: string | null
          operator?: string
          priority?: number
          record_status?: Database["public"]["Enums"]["record_status"]
          rule_id?: string
          status?: Database["public"]["Enums"]["tariff_status"]
          updated_at?: string
          user_id?: string
          value_json?: NonNullable<Json>
          value_numeric?: number | null
          value_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tariff_rule_conditions_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "tariff_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      tariff_rules: {
        Row: {
          created_at: string
          currency: string
          id: string
          label: string | null
          max_quantity: number | null
          min_quantity: number | null
          notes: string | null
          occupancy: number | null
          organization_id: string | null
          passenger_category_id: string | null
          plan_id: string
          price: number | null
          priority: number
          record_status: Database["public"]["Enums"]["record_status"]
          resource_id: string | null
          season_id: string | null
          service_kind:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          status: Database["public"]["Enums"]["tariff_status"]
          transport_service_type:
            | Database["public"]["Enums"]["transport_service_type"]
            | null
          updated_at: string
          user_id: string
          valid_from: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          id?: string
          label?: string | null
          max_quantity?: number | null
          min_quantity?: number | null
          notes?: string | null
          occupancy?: number | null
          organization_id?: string | null
          passenger_category_id?: string | null
          plan_id: string
          price?: number | null
          priority?: number
          record_status?: Database["public"]["Enums"]["record_status"]
          resource_id?: string | null
          season_id?: string | null
          service_kind?:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          status?: Database["public"]["Enums"]["tariff_status"]
          transport_service_type?:
            | Database["public"]["Enums"]["transport_service_type"]
            | null
          updated_at?: string
          user_id: string
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          created_at?: string
          currency?: string
          id?: string
          label?: string | null
          max_quantity?: number | null
          min_quantity?: number | null
          notes?: string | null
          occupancy?: number | null
          organization_id?: string | null
          passenger_category_id?: string | null
          plan_id?: string
          price?: number | null
          priority?: number
          record_status?: Database["public"]["Enums"]["record_status"]
          resource_id?: string | null
          season_id?: string | null
          service_kind?:
            | Database["public"]["Enums"]["booking_service_kind"]
            | null
          status?: Database["public"]["Enums"]["tariff_status"]
          transport_service_type?:
            | Database["public"]["Enums"]["transport_service_type"]
            | null
          updated_at?: string
          user_id?: string
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tariff_rules_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tariff_rules_passenger_category_id_fkey"
            columns: ["passenger_category_id"]
            isOneToOne: false
            referencedRelation: "passenger_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tariff_rules_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "tariff_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tariff_rules_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tariff_rules_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "tariff_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      tariff_seasons: {
        Row: {
          created_at: string
          date_from: string
          date_to: string
          id: string
          name: string
          notes: string | null
          organization_id: string | null
          priority: number
          record_status: Database["public"]["Enums"]["record_status"]
          season_type: Database["public"]["Enums"]["tariff_season_type"]
          status: Database["public"]["Enums"]["tariff_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_from: string
          date_to: string
          id?: string
          name: string
          notes?: string | null
          organization_id?: string | null
          priority?: number
          record_status?: Database["public"]["Enums"]["record_status"]
          season_type?: Database["public"]["Enums"]["tariff_season_type"]
          status?: Database["public"]["Enums"]["tariff_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date_from?: string
          date_to?: string
          id?: string
          name?: string
          notes?: string | null
          organization_id?: string | null
          priority?: number
          record_status?: Database["public"]["Enums"]["record_status"]
          season_type?: Database["public"]["Enums"]["tariff_season_type"]
          status?: Database["public"]["Enums"]["tariff_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tariff_seasons_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      transport_service_extras: {
        Row: {
          created_at: string
          extra_id: string
          id: string
          is_required: boolean
          notes: string | null
          quantity: number
          service_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          extra_id: string
          id?: string
          is_required?: boolean
          notes?: string | null
          quantity?: number
          service_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          extra_id?: string
          id?: string
          is_required?: boolean
          notes?: string | null
          quantity?: number
          service_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transport_service_extras_extra_id_fkey"
            columns: ["extra_id"]
            isOneToOne: false
            referencedRelation: "resource_extras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_service_extras_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "transport_services"
            referencedColumns: ["id"]
          },
        ]
      }
      transport_service_history: {
        Row: {
          actor_id: string | null
          comment: string | null
          created_at: string
          from_status:
            | Database["public"]["Enums"]["transport_service_status"]
            | null
          id: string
          owner_id: string
          service_id: string
          to_status: Database["public"]["Enums"]["transport_service_status"]
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          comment?: string | null
          created_at?: string
          from_status?:
            | Database["public"]["Enums"]["transport_service_status"]
            | null
          id?: string
          owner_id: string
          service_id: string
          to_status: Database["public"]["Enums"]["transport_service_status"]
        }
        Update: {
          actor_id?: string | null
          comment?: string | null
          created_at?: string
          from_status?:
            | Database["public"]["Enums"]["transport_service_status"]
            | null
          id?: string
          owner_id?: string
          service_id?: string
          to_status?: Database["public"]["Enums"]["transport_service_status"]
        }
        Relationships: [
          {
            foreignKeyName: "transport_service_history_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "transport_services"
            referencedColumns: ["id"]
          },
        ]
      }
      transport_services: {
        Row: {
          accepted_at: string | null
          amount: number | null
          arrived_at: string | null
          assigned_at: string | null
          assigned_by: string | null
          booking_id: string | null
          city: string | null
          collected_amount: number | null
          collected_at: string | null
          collected_by: string | null
          collection_amount: number | null
          collection_currency: string
          collection_status: Database["public"]["Enums"]["transport_collection_status"]
          commission_type: Database["public"]["Enums"]["commission_type"] | null
          commission_value: number | null
          company_id: string | null
          completed_at: string | null
          cost_amount: number | null
          cost_currency: string
          cost_exchange_rate: number | null
          cost_rate_date: string | null
          country: string | null
          created_at: string
          currency: string
          destination: string | null
          driver_resource_id: string | null
          duration_minutes: number | null
          estimated_end_time: string | null
          id: string
          last_status_at: string
          last_updated_by: string | null
          luggage_count: number | null
          notes: string | null
          onboard_at: string | null
          organization_id: string | null
          origin: string | null
          pax_count: number | null
          payment_mode: Database["public"]["Enums"]["transport_payment_mode"]
          provider_id: string | null
          record_status: Database["public"]["Enums"]["record_status"]
          rejected_at: string | null
          rejection_reason: string | null
          sale_amount: number | null
          sale_currency: string
          sale_exchange_rate: number | null
          sale_rate_date: string | null
          service_date: string | null
          service_time: string | null
          service_type: Database["public"]["Enums"]["transport_service_type"]
          settled_at: string | null
          settled_by: string | null
          settlement_note: string | null
          settlement_status: Database["public"]["Enums"]["transport_settlement_status"]
          started_at: string | null
          state: string | null
          status: Database["public"]["Enums"]["transport_service_status"]
          tourist_zone: string | null
          updated_at: string
          user_id: string
          vehicle_resource_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          amount?: number | null
          arrived_at?: string | null
          assigned_at?: string | null
          assigned_by?: string | null
          booking_id?: string | null
          city?: string | null
          collected_amount?: number | null
          collected_at?: string | null
          collected_by?: string | null
          collection_amount?: number | null
          collection_currency?: string
          collection_status?: Database["public"]["Enums"]["transport_collection_status"]
          commission_type?:
            | Database["public"]["Enums"]["commission_type"]
            | null
          commission_value?: number | null
          company_id?: string | null
          completed_at?: string | null
          cost_amount?: number | null
          cost_currency?: string
          cost_exchange_rate?: number | null
          cost_rate_date?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          destination?: string | null
          driver_resource_id?: string | null
          duration_minutes?: number | null
          estimated_end_time?: string | null
          id?: string
          last_status_at?: string
          last_updated_by?: string | null
          luggage_count?: number | null
          notes?: string | null
          onboard_at?: string | null
          organization_id?: string | null
          origin?: string | null
          pax_count?: number | null
          payment_mode?: Database["public"]["Enums"]["transport_payment_mode"]
          provider_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          rejected_at?: string | null
          rejection_reason?: string | null
          sale_amount?: number | null
          sale_currency?: string
          sale_exchange_rate?: number | null
          sale_rate_date?: string | null
          service_date?: string | null
          service_time?: string | null
          service_type?: Database["public"]["Enums"]["transport_service_type"]
          settled_at?: string | null
          settled_by?: string | null
          settlement_note?: string | null
          settlement_status?: Database["public"]["Enums"]["transport_settlement_status"]
          started_at?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["transport_service_status"]
          tourist_zone?: string | null
          updated_at?: string
          user_id: string
          vehicle_resource_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          amount?: number | null
          arrived_at?: string | null
          assigned_at?: string | null
          assigned_by?: string | null
          booking_id?: string | null
          city?: string | null
          collected_amount?: number | null
          collected_at?: string | null
          collected_by?: string | null
          collection_amount?: number | null
          collection_currency?: string
          collection_status?: Database["public"]["Enums"]["transport_collection_status"]
          commission_type?:
            | Database["public"]["Enums"]["commission_type"]
            | null
          commission_value?: number | null
          company_id?: string | null
          completed_at?: string | null
          cost_amount?: number | null
          cost_currency?: string
          cost_exchange_rate?: number | null
          cost_rate_date?: string | null
          country?: string | null
          created_at?: string
          currency?: string
          destination?: string | null
          driver_resource_id?: string | null
          duration_minutes?: number | null
          estimated_end_time?: string | null
          id?: string
          last_status_at?: string
          last_updated_by?: string | null
          luggage_count?: number | null
          notes?: string | null
          onboard_at?: string | null
          organization_id?: string | null
          origin?: string | null
          pax_count?: number | null
          payment_mode?: Database["public"]["Enums"]["transport_payment_mode"]
          provider_id?: string | null
          record_status?: Database["public"]["Enums"]["record_status"]
          rejected_at?: string | null
          rejection_reason?: string | null
          sale_amount?: number | null
          sale_currency?: string
          sale_exchange_rate?: number | null
          sale_rate_date?: string | null
          service_date?: string | null
          service_time?: string | null
          service_type?: Database["public"]["Enums"]["transport_service_type"]
          settled_at?: string | null
          settled_by?: string | null
          settlement_note?: string | null
          settlement_status?: Database["public"]["Enums"]["transport_settlement_status"]
          started_at?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["transport_service_status"]
          tourist_zone?: string | null
          updated_at?: string
          user_id?: string
          vehicle_resource_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transport_services_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_services_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_services_driver_resource_id_fkey"
            columns: ["driver_resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_services_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_services_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_services_vehicle_resource_id_fkey"
            columns: ["vehicle_resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      commission_adjustment_balances: {
        Row: {
          adjustment_id: string | null
          adjustment_type: string | null
          amount: number | null
          amount_applied: number | null
          beneficiary_id: string | null
          beneficiary_type:
            | Database["public"]["Enums"]["agreement_party"]
            | null
          created_at: string | null
          currency: string | null
          organization_id: string | null
          origin_commission_id: string | null
          origin_settlement_id: string | null
          reason: string | null
          remaining_amount: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "commission_adjustments_commission_id_fkey"
            columns: ["origin_commission_id"]
            isOneToOne: false
            referencedRelation: "commissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_adjustments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_adjustments_settlement_id_fkey"
            columns: ["origin_settlement_id"]
            isOneToOne: false
            referencedRelation: "commission_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      accept_organization_invitation: {
        Args: { _token: string }
        Returns: {
          created_at: string
          id: string
          invited_by: string | null
          is_owner: boolean
          organization_id: string
          role: Database["public"]["Enums"]["organization_member_role"]
          status: Database["public"]["Enums"]["organization_member_status"]
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "organization_members"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      accommodation_rate_quote: {
        Args: {
          _from: string
          _product_id: string
          _to: string
          _unit_id: string
        }
        Returns: Json
      }
      accrue_booking_commissions: {
        Args: { _booking_id: string }
        Returns: Json
      }
      accrue_commission: {
        Args: { _booking_service_id: string }
        Returns: Json
      }
      admins_exist: { Args: Record<PropertyKey, never>; Returns: boolean }
      apply_commission_adjustment_balance: {
        Args: {
          _adjustment_id: string
          _amount: number
          _settlement_id: string
        }
        Returns: Json
      }
      authorize_commission_beneficiary: {
        Args: {
          _beneficiary_id: string
          _beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          _notes?: string
          _reason?: string
        }
        Returns: Json
      }
      booking_public_tracking: {
        Args: { _token: string }
        Returns: {
          booking_number: string
          client_status: Database["public"]["Enums"]["client_trip_status"]
          destination: string
          travel_end: string
          travel_start: string
          updated_at: string
        }[]
      }
      booking_trip_state: { Args: { _booking_id: string }; Returns: Json }
      calculate_passenger_age: {
        Args: { _birth_date: string; _travel_date?: string }
        Returns: number
      }
      can_create_booking_for_organization: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      can_create_opportunity_for_organization: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      can_create_quotation_for_organization: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      can_edit_org_catalog: { Args: { _org_id: string }; Returns: boolean }
      can_manage_availability_profile: {
        Args: { _profile_id: string }
        Returns: boolean
      }
      can_manage_org_invitations: {
        Args: { _org_id: string }
        Returns: boolean
      }
      can_manage_organization_members: {
        Args: { _org_id: string }
        Returns: boolean
      }
      can_manage_package: { Args: { _package_id: string }; Returns: boolean }
      can_manage_package_template: {
        Args: { _template_id: string }
        Returns: boolean
      }
      can_manage_pricing_profile: {
        Args: { _profile_id: string }
        Returns: boolean
      }
      can_manage_product: { Args: { _product_id: string }; Returns: boolean }
      can_manage_search_request: {
        Args: { _request_id: string }
        Returns: boolean
      }
      can_manage_search_result: {
        Args: { _result_id: string }
        Returns: boolean
      }
      can_manage_smart_quote: { Args: { _quote_id: string }; Returns: boolean }
      can_read_package: { Args: { _package_id: string }; Returns: boolean }
      can_read_package_template: {
        Args: { _template_id: string }
        Returns: boolean
      }
      can_read_product: { Args: { _product_id: string }; Returns: boolean }
      can_read_search_request: {
        Args: { _request_id: string }
        Returns: boolean
      }
      can_read_search_result: { Args: { _result_id: string }; Returns: boolean }
      can_read_shared_product: {
        Args: {
          _org_id: string
          _visibility: Database["public"]["Enums"]["product_visibility"]
        }
        Returns: boolean
      }
      can_read_smart_quote: { Args: { _quote_id: string }; Returns: boolean }
      cancel_organization_invitation: {
        Args: { _invitation_id: string }
        Returns: undefined
      }
      change_organization_member_role: {
        Args: {
          _member_id: string
          _new_role: Database["public"]["Enums"]["organization_member_role"]
        }
        Returns: {
          created_at: string
          id: string
          invited_by: string | null
          is_owner: boolean
          organization_id: string
          role: Database["public"]["Enums"]["organization_member_role"]
          status: Database["public"]["Enums"]["organization_member_status"]
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "organization_members"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      claim_admin_if_none: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      compute_commission: {
        Args: {
          _base: Database["public"]["Enums"]["agreement_base"]
          _calc_type: Database["public"]["Enums"]["commission_type"]
          _cost: number
          _discount: number
          _excludes_extras?: boolean
          _excludes_taxes?: boolean
          _extras: number
          _gross: number
          _max_amount?: number
          _min_amount?: number
          _taxes: number
          _value: number
        }
        Returns: {
          base_amount: number
          commission_amount: number
          warnings: Json
        }[]
      }
      create_booking_timeline_event: {
        Args: {
          _actor?: string
          _actor_role?: string
          _booking_id: string
          _entity_id?: string
          _entity_type?: string
          _event_type: Database["public"]["Enums"]["booking_timeline_event"]
          _metadata?: Json
          _visibility?: Database["public"]["Enums"]["timeline_visibility"]
        }
        Returns: string
      }
      create_commission_adjustment: {
        Args: {
          _adjustment_type: string
          _amount: number
          _commission_id?: string
          _currency?: string
          _idempotency_key?: string
          _notes?: string
          _reason: string
          _settlement_id?: string
          _source_id?: string
          _source_type?: string
        }
        Returns: Json
      }
      currency_rate_at: {
        Args: {
          _at?: string
          _from_iso: string
          _rate_type?: string
          _to_iso: string
        }
        Returns: number
      }
      current_agent_id: { Args: Record<PropertyKey, never>; Returns: string }
      current_driver_resource_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      default_checklist_items: {
        Args: Record<PropertyKey, never>
        Returns: {
          code: string
          is_critical: boolean
          label: string
          sort_order: number
        }[]
      }
      driver_service_context: {
        Args: Record<PropertyKey, never>
        Returns: {
          booking_number: string
          client_name: string
          service_id: string
        }[]
      }
      ensure_provider_organization: {
        Args: { _provider_id: string }
        Returns: string
      }
      expire_due_quotations: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      expire_stale_invitations: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      generate_commission_settlements: {
        Args: { _as_of?: string }
        Returns: Json
      }
      get_invitation_by_token: { Args: { _token: string }; Returns: Json }
      has_org_role: {
        Args: { _org_id: string; _role: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      invite_organization_member: {
        Args: {
          _email: string
          _org_id: string
          _role: Database["public"]["Enums"]["organization_member_role"]
        }
        Returns: {
          accepted_at: string | null
          accepted_by: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          last_sent_at: string | null
          network_id: string | null
          organization_id: string
          responded_at: string | null
          role: Database["public"]["Enums"]["organization_member_role"]
          send_count: number
          state: Database["public"]["Enums"]["invitation_status"]
          status: Database["public"]["Enums"]["organization_member_status"]
          token: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "organization_invitations"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      is_approved: { Args: { _user_id: string }; Returns: boolean }
      is_authorized_beneficiary: {
        Args: {
          _beneficiary_id: string
          _beneficiary_type: Database["public"]["Enums"]["agreement_party"]
        }
        Returns: boolean
      }
      is_driver: { Args: { _user_id: string }; Returns: boolean }
      is_member_of: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_operations: { Args: { _user_id: string }; Returns: boolean }
      is_settlement_beneficiary: {
        Args: { _settlement_id: string; _user_id: string }
        Returns: boolean
      }
      list_organization_members: {
        Args: { _org_id: string }
        Returns: {
          created_at: string
          email: string
          full_name: string
          id: string
          is_owner: boolean
          organization_id: string
          role: Database["public"]["Enums"]["organization_member_role"]
          status: Database["public"]["Enums"]["organization_member_status"]
          updated_at: string
          user_id: string
        }[]
      }
      log_pipeline_close_issue: {
        Args: { _details?: Json; _opportunity_id: string }
        Returns: undefined
      }
      mark_invitation_sent: {
        Args: { _invitation_id: string; _renew: boolean }
        Returns: {
          accepted_at: string | null
          accepted_by: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          last_sent_at: string | null
          network_id: string | null
          organization_id: string
          responded_at: string | null
          role: Database["public"]["Enums"]["organization_member_role"]
          send_count: number
          state: Database["public"]["Enums"]["invitation_status"]
          status: Database["public"]["Enums"]["organization_member_status"]
          token: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "organization_invitations"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      mark_notifications_read: { Args: { _ids: string[] }; Returns: number }
      member_of_booking_org: { Args: { _booking_id: string }; Returns: boolean }
      member_of_lead_org: { Args: { _lead_id: string }; Returns: boolean }
      member_of_opportunity_org: {
        Args: { _opportunity_id: string }
        Returns: boolean
      }
      member_of_quotation_org: {
        Args: { _quotation_id: string }
        Returns: boolean
      }
      notify_operations_team: {
        Args: {
          _body: string
          _data: Json
          _entity: string
          _entity_id: string
          _kind: string
          _owner: string
          _title: string
        }
        Returns: undefined
      }
      org_identity_can_admin: { Args: { _org_id: string }; Returns: boolean }
      org_identity_can_delete: { Args: { _org_id: string }; Returns: boolean }
      org_identity_can_read: { Args: { _org_id: string }; Returns: boolean }
      org_identity_can_write: { Args: { _org_id: string }; Returns: boolean }
      product_availability_status: {
        Args: { _from: string; _product_ids: string[]; _to: string }
        Returns: {
          product_id: string
          status: string
        }[]
      }
      product_units_availability: {
        Args: { _from: string; _product_ids: string[]; _to: string }
        Returns: {
          name: string
          product_id: string
          status: string
          variant_id: string
        }[]
      }
      provider_in_package_template: {
        Args: { _template_id: string }
        Returns: boolean
      }
      quotation_status_can_transition: {
        Args: {
          _from: Database["public"]["Enums"]["quotation_status"]
          _to: Database["public"]["Enums"]["quotation_status"]
        }
        Returns: boolean
      }
      rate_at: {
        Args: { _base: string; _date?: string; _owner: string; _quote: string }
        Returns: number
      }
      reconcile_settlement_payment: {
        Args: { _notes?: string; _settlement_id: string; _status: string }
        Returns: Json
      }
      record_commission_settlement_payment: {
        Args: {
          _amount: number
          _currency: string
          _notes?: string
          _payment_date: string
          _payment_method?: string
          _payment_proof_path?: string
          _payment_reference?: string
          _settlement_id: string
        }
        Returns: Json
      }
      register_currency_exchange_rate: {
        Args: {
          _from_iso: string
          _note?: string
          _rate: number
          _rate_type?: string
          _source?: string
          _to_iso: string
          _valid_from?: string
        }
        Returns: string
      }
      reject_organization_invitation: {
        Args: { _token: string }
        Returns: undefined
      }
      remove_organization_member: {
        Args: { _member_id: string }
        Returns: {
          created_at: string
          id: string
          invited_by: string | null
          is_owner: boolean
          organization_id: string
          role: Database["public"]["Enums"]["organization_member_role"]
          status: Database["public"]["Enums"]["organization_member_status"]
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "organization_members"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      resolve_agreement: {
        Args: {
          _agent_id?: string
          _city?: string
          _country?: string
          _date?: string
          _organization_id?: string
          _owner: string
          _scope?: Database["public"]["Enums"]["agreement_scope"]
          _service_kind?: Database["public"]["Enums"]["booking_service_kind"]
          _state?: string
          _transport_type?: Database["public"]["Enums"]["transport_service_type"]
        }
        Returns: {
          agreement_id: string
          agreement_snapshot: Json
          agreement_version: number
          base: Database["public"]["Enums"]["agreement_base"]
          calc_type: Database["public"]["Enums"]["commission_type"]
          calc_value: number
          currency: string
          excludes_extras: boolean
          excludes_taxes: boolean
          max_amount: number
          min_amount: number
          rule_id: string
          rule_snapshot: Json
          score: number
        }[]
      }
      resolve_booking_organization: {
        Args: {
          _agent_id?: string
          _creator_user_id: string
          _explicit_org_id?: string
        }
        Returns: Json
      }
      resolve_opportunity_organization: {
        Args: {
          _assigned_agent_id?: string
          _client_id?: string
          _creator_user_id: string
          _explicit_org_id?: string
          _quotation_id?: string
        }
        Returns: Json
      }
      resolve_quotation_organization: {
        Args: {
          _client_id?: string
          _creator_user_id: string
          _explicit_org_id?: string
          _opportunity_id?: string
        }
        Returns: Json
      }
      resolve_smart_quote_organization: {
        Args: {
          _agent_id?: string
          _client_id?: string
          _creator_user_id: string
          _explicit_org_id?: string
          _opportunity_id?: string
        }
        Returns: Json
      }
      review_commission_adjustment: {
        Args: { _adjustment_id: string; _approve: boolean; _reason?: string }
        Returns: Json
      }
      review_settlement_document: {
        Args: { _approve: boolean; _document_id: string; _reason?: string }
        Returns: Json
      }
      revoke_commission_beneficiary: {
        Args: {
          _beneficiary_id: string
          _beneficiary_type: Database["public"]["Enums"]["agreement_party"]
          _reason: string
        }
        Returns: Json
      }
      set_commission_status: {
        Args: {
          _comment?: string
          _commission_id: string
          _to: Database["public"]["Enums"]["commission_status"]
        }
        Returns: Json
      }
      set_settlement_notes: {
        Args: { _notes: string; _settlement_id: string }
        Returns: Json
      }
      set_settlement_status: {
        Args: {
          _comment?: string
          _settlement_id: string
          _to: Database["public"]["Enums"]["settlement_status"]
        }
        Returns: Json
      }
      settlement_payable_amount: {
        Args: { _settlement_id: string }
        Returns: number
      }
      simulate_commission: {
        Args: { _booking_service_id: string }
        Returns: Json
      }
      simulate_commission_transport: {
        Args: { _transport_service_id: string }
        Returns: Json
      }
      smart_quote_share_revoke: {
        Args: { _smart_quote_id: string }
        Returns: undefined
      }
      smart_quote_share_token: {
        Args: { _days?: number; _smart_quote_id: string }
        Returns: string
      }
      submit_settlement_invoice: {
        Args: {
          _adjustment_id?: string
          _amount?: number
          _commission_id?: string
          _currency?: string
          _document_type?: string
          _file_name?: string
          _file_path: string
          _file_size?: number
          _invoice_date?: string
          _invoice_kind?: string
          _invoice_number?: string
          _mime_type?: string
          _notes?: string
          _settlement_id: string
        }
        Returns: Json
      }
      sync_booking_client_status: {
        Args: { _booking_id: string }
        Returns: undefined
      }
      sync_transport_resource_state: {
        Args: { _resource_id: string }
        Returns: undefined
      }
      validate_booking_organization: {
        Args: { _booking_id: string }
        Returns: Json
      }
      verify_cron_token: {
        Args: { _name: string; _token: string }
        Returns: boolean
      }
    }
    Enums: {
      account_status: "pending" | "approved" | "rejected" | "suspended"
      agent_access_status: "none" | "invited" | "linked"
      agent_availability: "available" | "busy" | "unavailable" | "off_hours"
      agent_status:
        | "pending"
        | "training"
        | "active"
        | "suspended"
        | "inactive"
        | "archived"
      agent_wa_status: "available" | "busy" | "offline"
      agreement_base: "gross" | "net" | "cost" | "margin"
      agreement_party: "organization" | "agent" | "viae"
      agreement_scope:
        | "all"
        | "booking"
        | "booking_service"
        | "transport_service"
        | "quotation"
      agreement_status:
        | "draft"
        | "active"
        | "expired"
        | "suspended"
        | "archived"
      agreement_type:
        | "commission_percentage"
        | "fixed_commission"
        | "net_rate"
        | "service_fee"
        | "custom"
      app_role: "admin" | "agent" | "provider" | "operations"
      availability_block_origin:
        | "manual"
        | "viae_booking"
        | "ical"
        | "booking_engine"
        | "channel_manager"
        | "api"
        | "other"
      availability_quantity_type:
        | "capacity"
        | "units"
        | "seats"
        | "rooms"
        | "vehicles"
        | "slots"
      availability_request_status:
        | "pending"
        | "processing"
        | "completed"
        | "failed"
      availability_request_type: "manual" | "api" | "cache" | "fallback"
      availability_source_type: "manual" | "api" | "cache" | "external"
      availability_status:
        | "available"
        | "limited"
        | "full"
        | "closed"
        | "blocked"
      beneficiary_authorization_action: "authorized" | "revoked"
      beneficiary_authorization_status: "authorized" | "revoked"
      booking_document_kind: "voucher" | "receipt" | "invoice" | "other"
      booking_operation_status:
        | "pending_operation"
        | "preparing"
        | "services_coordinated"
        | "ready"
        | "in_execution"
        | "finished"
        | "incident"
        | "cancelled"
      booking_payment_kind: "deposit" | "balance" | "other"
      booking_payment_status:
        | "pending"
        | "partial"
        | "paid"
        | "refunded"
        | "cancelled"
      booking_service_kind:
        | "accommodation"
        | "transfer"
        | "excursion"
        | "car_rental"
        | "flight"
        | "insurance"
        | "gastronomy"
        | "other"
      booking_status:
        | "pending"
        | "confirmed"
        | "in_progress"
        | "reserved"
        | "voucher_issued"
        | "completed"
        | "cancelled"
      booking_timeline_event:
        | "created"
        | "updated"
        | "status_changed"
        | "payment_received"
        | "service_confirmed"
        | "provider_confirmed"
        | "resource_assigned"
        | "document_added"
        | "checklist_completed"
        | "incident_opened"
        | "incident_resolved"
        | "communication_sent"
        | "communication_read"
      checklist_item_status:
        | "pending"
        | "in_progress"
        | "done"
        | "not_applicable"
      client_trip_status:
        | "confirmed"
        | "driver_assigned"
        | "preparing"
        | "on_the_way"
        | "finished"
        | "cancelled"
      commission_status:
        | "simulated"
        | "accrued"
        | "approved"
        | "settled"
        | "cancelled"
      commission_type: "percentage" | "fixed"
      communication_event_status: "pending" | "sent" | "error"
      communication_event_type:
        | "trip_assigned"
        | "trip_reminder"
        | "schedule_changed"
        | "service_confirmed"
        | "trip_completed"
      company_kind: "internal" | "external"
      incident_category:
        | "flight"
        | "hotel"
        | "transfer"
        | "excursion"
        | "vehicle"
        | "driver"
        | "client"
        | "payment"
        | "documentation"
        | "provider"
        | "other"
      incident_priority: "low" | "medium" | "high" | "urgent"
      incident_status: "open" | "in_review" | "resolved" | "closed"
      invitation_status:
        | "pending"
        | "accepted"
        | "rejected"
        | "expired"
        | "cancelled"
      itinerary_request_source:
        | "crm"
        | "widget"
        | "api"
        | "manual"
        | "whitelabel"
      itinerary_request_status:
        | "pending"
        | "processing"
        | "completed"
        | "cancelled"
      itinerary_service_kind:
        | "hotel"
        | "transfer"
        | "activity"
        | "car_rental"
        | "insurance"
        | "flight"
        | "meal"
        | "custom"
      itinerary_type:
        | "city_break"
        | "circuit"
        | "excursion"
        | "package"
        | "custom"
      lead_assignment_mode: "manual" | "automatic"
      lead_source:
        | "website"
        | "whatsapp"
        | "instagram"
        | "facebook"
        | "google"
        | "referral"
        | "existing_client"
        | "other"
      lead_status:
        | "new"
        | "unassigned"
        | "assigned"
        | "contacted"
        | "quoted"
        | "following_up"
        | "won"
        | "lost"
      opportunity_stage:
        | "new"
        | "contacted"
        | "quoted"
        | "following_up"
        | "negotiating"
        | "booked"
        | "completed"
        | "lost"
        | "cancelled"
      opportunity_status:
        | "new"
        | "contacted"
        | "quoted"
        | "negotiating"
        | "won"
        | "lost"
        | "confirmed"
        | "cancelled"
        | "expired"
      orchestrator_rule_scope:
        | "global"
        | "destination"
        | "product_category"
        | "provider"
      orchestrator_rule_type:
        | "priority"
        | "compatibility"
        | "exclusion"
        | "preference"
        | "package"
      organization_member_role:
        | "organization_owner"
        | "organization_admin"
        | "operations"
        | "agent"
        | "provider"
        | "driver"
        | "viewer"
      organization_member_status:
        | "active"
        | "pending"
        | "inactive"
        | "suspended"
      organization_role:
        | "provider"
        | "agency"
        | "wholesaler"
        | "corporate_client"
        | "partner"
      package_component_type:
        | "accommodation"
        | "activity"
        | "transfer"
        | "rental"
        | "other"
      package_composition_status:
        | "draft"
        | "generated"
        | "selected"
        | "rejected"
      package_constraint_operator:
        | "equals"
        | "greater_than"
        | "less_than"
        | "between"
      package_constraint_type:
        | "budget"
        | "age"
        | "duration"
        | "destination"
        | "availability"
        | "provider"
      package_item_component_type:
        | "accommodation"
        | "activity"
        | "excursion"
        | "transfer"
        | "rental"
        | "other"
      package_rule_type:
        | "compatibility"
        | "exclusion"
        | "requirement"
        | "recommendation"
        | "upgrade"
      package_template_status: "draft" | "active" | "inactive" | "archived"
      package_version_status: "draft" | "published" | "retired"
      passenger_type: "adult" | "child" | "infant" | "senior" | "other"
      person_role_type:
        | "customer"
        | "passenger"
        | "agent"
        | "supplier_contact"
        | "driver"
        | "employee"
      pricing_calculation_type: "fixed_amount" | "percentage" | "per_unit"
      pricing_condition_operator:
        | "equals"
        | "between"
        | "greater_than"
        | "less_than"
      pricing_condition_type:
        | "day_of_week"
        | "destination"
        | "booking_window"
        | "nationality"
        | "partner"
        | "organization"
      pricing_passenger_type: "adult" | "child" | "infant" | "senior" | "any"
      pricing_profile_status: "draft" | "active" | "inactive" | "archived"
      pricing_rule_type:
        | "passenger"
        | "group"
        | "seasonal"
        | "fixed"
        | "percentage"
        | "supplement"
        | "discount"
      product_availability_mode: "calendar" | "request" | "external"
      product_availability_rule_type:
        | "weekly"
        | "date_range"
        | "blackout"
        | "minimum_stay"
        | "minimum_notice"
      product_availability_status: "draft" | "active" | "inactive"
      product_category:
        | "accommodation"
        | "activity"
        | "excursion"
        | "transfer"
        | "rental"
        | "package"
        | "other"
        | "insurance"
        | "flight"
      product_commercial_origin: "own" | "external"
      product_media_type: "image" | "video" | "document"
      product_source_type: "manual" | "api" | "feed" | "import" | "other"
      product_status: "draft" | "active" | "inactive" | "archived"
      product_visibility: "private" | "network" | "public"
      provider_operation_mode:
        | "manual"
        | "viae_portal"
        | "api"
        | "webhook"
        | "email"
        | "whatsapp"
        | "other"
      provider_preference_type:
        | "preferred"
        | "blocked"
        | "priority"
        | "commission"
        | "quality"
      provider_source_kind:
        | "direct"
        | "wholesaler_b2b"
        | "platform"
        | "api"
        | "other"
      provider_status: "active" | "inactive" | "suspended" | "archived"
      provider_type:
        | "wholesaler"
        | "hotel"
        | "car_rental"
        | "transport_company"
        | "excursion_operator"
        | "independent_guide"
        | "gastronomy"
        | "nautical"
        | "air"
        | "ground"
        | "other"
      quotation_item_category:
        | "accommodation"
        | "excursion"
        | "vehicle_rental"
        | "transfer"
        | "insurance"
        | "flight"
        | "other"
      quotation_status:
        | "draft"
        | "sent"
        | "pending"
        | "accepted"
        | "rejected"
        | "expired"
      rate_source: "manual" | "snapshot" | "api" | "inherited"
      record_status: "active" | "archived" | "inactive" | "suspended"
      resource_availability:
        | "available"
        | "busy"
        | "unavailable"
        | "out_of_service"
        | "off_hours"
        | "assigned"
        | "reserved"
        | "in_service"
      resource_category:
        | "accommodation"
        | "room"
        | "vehicle"
        | "driver"
        | "taxi"
        | "transfer"
        | "excursion"
        | "guide"
        | "insurance"
        | "rental"
        | "tourism_service"
        | "agent"
        | "other"
      resource_class: "person" | "vehicle" | "company" | "equipment"
      resource_owner_type:
        | "viae"
        | "provider"
        | "partner_company"
        | "private"
        | "other"
      search_availability_status:
        | "available"
        | "unavailable"
        | "request_only"
        | "unknown"
      search_component_type:
        | "product"
        | "transfer"
        | "accommodation"
        | "activity"
        | "rental"
      search_pricing_status: "calculated" | "unavailable" | "pending"
      search_request_status:
        | "pending"
        | "processing"
        | "completed"
        | "failed"
        | "expired"
      search_request_type:
        | "package"
        | "accommodation"
        | "activity"
        | "transfer"
        | "rental"
        | "custom"
      search_service_category:
        | "accommodation"
        | "activity"
        | "transfer"
        | "rental"
        | "package"
      search_source_type: "internal" | "api" | "manual"
      settlement_frequency: "monthly" | "biweekly"
      settlement_status:
        | "draft"
        | "pending_review"
        | "approved"
        | "invoice_pending"
        | "invoice_review"
        | "ready_for_payment"
        | "settled"
      smart_quote_item_type:
        | "accommodation"
        | "activity"
        | "excursion"
        | "transfer"
        | "rental"
        | "package"
        | "other"
      smart_quote_source: "manual" | "orchestrator" | "package" | "external"
      smart_quote_source_type: "internal" | "provider" | "api" | "manual"
      smart_quote_status:
        | "draft"
        | "calculating"
        | "ready"
        | "sent"
        | "accepted"
        | "rejected"
        | "expired"
      smart_quote_version_status: "draft" | "published" | "retired"
      tariff_condition_type:
        | "nights"
        | "operating_days"
        | "min_advance_days"
        | "group_size"
        | "promotion"
        | "restriction"
        | "other"
      tariff_season_type: "high" | "mid" | "low" | "special"
      tariff_status: "draft" | "active" | "inactive" | "archived"
      timeline_visibility: "internal" | "client"
      transport_collection_status:
        | "not_applicable"
        | "pending"
        | "collected"
        | "reported"
      transport_payment_mode:
        | "prepaid_viae"
        | "direct_to_driver"
        | "partial"
        | "pending"
      transport_service_status:
        | "pending"
        | "requested"
        | "assigned"
        | "accepted"
        | "in_transit"
        | "completed"
        | "cancelled"
        | "rejected"
        | "en_route"
        | "at_origin"
      transport_service_type:
        | "taxi"
        | "airport_transfer"
        | "tourist_transfer"
        | "intercity_transfer"
        | "private_transfer"
        | "corporate_transfer"
        | "group_transfer"
        | "driver_excursion"
        | "other"
      transport_settlement_status: "pending" | "in_review" | "settled"
      trip_type:
        | "vacation"
        | "family"
        | "adventure"
        | "honeymoon"
        | "corporate"
        | "getaway"
        | "other"
      vehicle_type:
        | "sedan"
        | "suv"
        | "van"
        | "minibus"
        | "bus"
        | "pickup"
        | "motorcycle"
        | "accessible"
        | "other"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      account_status: ["pending", "approved", "rejected", "suspended"],
      agent_access_status: ["none", "invited", "linked"],
      agent_availability: ["available", "busy", "unavailable", "off_hours"],
      agent_status: [
        "pending",
        "training",
        "active",
        "suspended",
        "inactive",
        "archived",
      ],
      agent_wa_status: ["available", "busy", "offline"],
      agreement_base: ["gross", "net", "cost", "margin"],
      agreement_party: ["organization", "agent", "viae"],
      agreement_scope: [
        "all",
        "booking",
        "booking_service",
        "transport_service",
        "quotation",
      ],
      agreement_status: ["draft", "active", "expired", "suspended", "archived"],
      agreement_type: [
        "commission_percentage",
        "fixed_commission",
        "net_rate",
        "service_fee",
        "custom",
      ],
      app_role: ["admin", "agent", "provider", "operations"],
      availability_block_origin: [
        "manual",
        "viae_booking",
        "ical",
        "booking_engine",
        "channel_manager",
        "api",
        "other",
      ],
      availability_quantity_type: [
        "capacity",
        "units",
        "seats",
        "rooms",
        "vehicles",
        "slots",
      ],
      availability_request_status: [
        "pending",
        "processing",
        "completed",
        "failed",
      ],
      availability_request_type: ["manual", "api", "cache", "fallback"],
      availability_source_type: ["manual", "api", "cache", "external"],
      availability_status: [
        "available",
        "limited",
        "full",
        "closed",
        "blocked",
      ],
      beneficiary_authorization_action: ["authorized", "revoked"],
      beneficiary_authorization_status: ["authorized", "revoked"],
      booking_document_kind: ["voucher", "receipt", "invoice", "other"],
      booking_operation_status: [
        "pending_operation",
        "preparing",
        "services_coordinated",
        "ready",
        "in_execution",
        "finished",
        "incident",
        "cancelled",
      ],
      booking_payment_kind: ["deposit", "balance", "other"],
      booking_payment_status: [
        "pending",
        "partial",
        "paid",
        "refunded",
        "cancelled",
      ],
      booking_service_kind: [
        "accommodation",
        "transfer",
        "excursion",
        "car_rental",
        "flight",
        "insurance",
        "gastronomy",
        "other",
      ],
      booking_status: [
        "pending",
        "confirmed",
        "in_progress",
        "reserved",
        "voucher_issued",
        "completed",
        "cancelled",
      ],
      booking_timeline_event: [
        "created",
        "updated",
        "status_changed",
        "payment_received",
        "service_confirmed",
        "provider_confirmed",
        "resource_assigned",
        "document_added",
        "checklist_completed",
        "incident_opened",
        "incident_resolved",
        "communication_sent",
        "communication_read",
      ],
      checklist_item_status: [
        "pending",
        "in_progress",
        "done",
        "not_applicable",
      ],
      client_trip_status: [
        "confirmed",
        "driver_assigned",
        "preparing",
        "on_the_way",
        "finished",
        "cancelled",
      ],
      commission_status: [
        "simulated",
        "accrued",
        "approved",
        "settled",
        "cancelled",
      ],
      commission_type: ["percentage", "fixed"],
      communication_event_status: ["pending", "sent", "error"],
      communication_event_type: [
        "trip_assigned",
        "trip_reminder",
        "schedule_changed",
        "service_confirmed",
        "trip_completed",
      ],
      company_kind: ["internal", "external"],
      incident_category: [
        "flight",
        "hotel",
        "transfer",
        "excursion",
        "vehicle",
        "driver",
        "client",
        "payment",
        "documentation",
        "provider",
        "other",
      ],
      incident_priority: ["low", "medium", "high", "urgent"],
      incident_status: ["open", "in_review", "resolved", "closed"],
      invitation_status: [
        "pending",
        "accepted",
        "rejected",
        "expired",
        "cancelled",
      ],
      itinerary_request_source: [
        "crm",
        "widget",
        "api",
        "manual",
        "whitelabel",
      ],
      itinerary_request_status: [
        "pending",
        "processing",
        "completed",
        "cancelled",
      ],
      itinerary_service_kind: [
        "hotel",
        "transfer",
        "activity",
        "car_rental",
        "insurance",
        "flight",
        "meal",
        "custom",
      ],
      itinerary_type: [
        "city_break",
        "circuit",
        "excursion",
        "package",
        "custom",
      ],
      lead_assignment_mode: ["manual", "automatic"],
      lead_source: [
        "website",
        "whatsapp",
        "instagram",
        "facebook",
        "google",
        "referral",
        "existing_client",
        "other",
      ],
      lead_status: [
        "new",
        "unassigned",
        "assigned",
        "contacted",
        "quoted",
        "following_up",
        "won",
        "lost",
      ],
      opportunity_stage: [
        "new",
        "contacted",
        "quoted",
        "following_up",
        "negotiating",
        "booked",
        "completed",
        "lost",
        "cancelled",
      ],
      opportunity_status: [
        "new",
        "contacted",
        "quoted",
        "negotiating",
        "won",
        "lost",
        "confirmed",
        "cancelled",
        "expired",
      ],
      orchestrator_rule_scope: [
        "global",
        "destination",
        "product_category",
        "provider",
      ],
      orchestrator_rule_type: [
        "priority",
        "compatibility",
        "exclusion",
        "preference",
        "package",
      ],
      organization_member_role: [
        "organization_owner",
        "organization_admin",
        "operations",
        "agent",
        "provider",
        "driver",
        "viewer",
      ],
      organization_member_status: [
        "active",
        "pending",
        "inactive",
        "suspended",
      ],
      organization_role: [
        "provider",
        "agency",
        "wholesaler",
        "corporate_client",
        "partner",
      ],
      package_component_type: [
        "accommodation",
        "activity",
        "transfer",
        "rental",
        "other",
      ],
      package_composition_status: [
        "draft",
        "generated",
        "selected",
        "rejected",
      ],
      package_constraint_operator: [
        "equals",
        "greater_than",
        "less_than",
        "between",
      ],
      package_constraint_type: [
        "budget",
        "age",
        "duration",
        "destination",
        "availability",
        "provider",
      ],
      package_item_component_type: [
        "accommodation",
        "activity",
        "excursion",
        "transfer",
        "rental",
        "other",
      ],
      package_rule_type: [
        "compatibility",
        "exclusion",
        "requirement",
        "recommendation",
        "upgrade",
      ],
      package_template_status: ["draft", "active", "inactive", "archived"],
      package_version_status: ["draft", "published", "retired"],
      passenger_type: ["adult", "child", "infant", "senior", "other"],
      person_role_type: [
        "customer",
        "passenger",
        "agent",
        "supplier_contact",
        "driver",
        "employee",
      ],
      pricing_calculation_type: ["fixed_amount", "percentage", "per_unit"],
      pricing_condition_operator: [
        "equals",
        "between",
        "greater_than",
        "less_than",
      ],
      pricing_condition_type: [
        "day_of_week",
        "destination",
        "booking_window",
        "nationality",
        "partner",
        "organization",
      ],
      pricing_passenger_type: ["adult", "child", "infant", "senior", "any"],
      pricing_profile_status: ["draft", "active", "inactive", "archived"],
      pricing_rule_type: [
        "passenger",
        "group",
        "seasonal",
        "fixed",
        "percentage",
        "supplement",
        "discount",
      ],
      product_availability_mode: ["calendar", "request", "external"],
      product_availability_rule_type: [
        "weekly",
        "date_range",
        "blackout",
        "minimum_stay",
        "minimum_notice",
      ],
      product_availability_status: ["draft", "active", "inactive"],
      product_category: [
        "accommodation",
        "activity",
        "excursion",
        "transfer",
        "rental",
        "package",
        "other",
        "insurance",
        "flight",
      ],
      product_commercial_origin: ["own", "external"],
      product_media_type: ["image", "video", "document"],
      product_source_type: ["manual", "api", "feed", "import", "other"],
      product_status: ["draft", "active", "inactive", "archived"],
      product_visibility: ["private", "network", "public"],
      provider_operation_mode: [
        "manual",
        "viae_portal",
        "api",
        "webhook",
        "email",
        "whatsapp",
        "other",
      ],
      provider_preference_type: [
        "preferred",
        "blocked",
        "priority",
        "commission",
        "quality",
      ],
      provider_source_kind: [
        "direct",
        "wholesaler_b2b",
        "platform",
        "api",
        "other",
      ],
      provider_status: ["active", "inactive", "suspended", "archived"],
      provider_type: [
        "wholesaler",
        "hotel",
        "car_rental",
        "transport_company",
        "excursion_operator",
        "independent_guide",
        "gastronomy",
        "nautical",
        "air",
        "ground",
        "other",
      ],
      quotation_item_category: [
        "accommodation",
        "excursion",
        "vehicle_rental",
        "transfer",
        "insurance",
        "flight",
        "other",
      ],
      quotation_status: [
        "draft",
        "sent",
        "pending",
        "accepted",
        "rejected",
        "expired",
      ],
      rate_source: ["manual", "snapshot", "api", "inherited"],
      record_status: ["active", "archived", "inactive", "suspended"],
      resource_availability: [
        "available",
        "busy",
        "unavailable",
        "out_of_service",
        "off_hours",
        "assigned",
        "reserved",
        "in_service",
      ],
      resource_category: [
        "accommodation",
        "room",
        "vehicle",
        "driver",
        "taxi",
        "transfer",
        "excursion",
        "guide",
        "insurance",
        "rental",
        "tourism_service",
        "agent",
        "other",
      ],
      resource_class: ["person", "vehicle", "company", "equipment"],
      resource_owner_type: [
        "viae",
        "provider",
        "partner_company",
        "private",
        "other",
      ],
      search_availability_status: [
        "available",
        "unavailable",
        "request_only",
        "unknown",
      ],
      search_component_type: [
        "product",
        "transfer",
        "accommodation",
        "activity",
        "rental",
      ],
      search_pricing_status: ["calculated", "unavailable", "pending"],
      search_request_status: [
        "pending",
        "processing",
        "completed",
        "failed",
        "expired",
      ],
      search_request_type: [
        "package",
        "accommodation",
        "activity",
        "transfer",
        "rental",
        "custom",
      ],
      search_service_category: [
        "accommodation",
        "activity",
        "transfer",
        "rental",
        "package",
      ],
      search_source_type: ["internal", "api", "manual"],
      settlement_frequency: ["monthly", "biweekly"],
      settlement_status: [
        "draft",
        "pending_review",
        "approved",
        "invoice_pending",
        "invoice_review",
        "ready_for_payment",
        "settled",
      ],
      smart_quote_item_type: [
        "accommodation",
        "activity",
        "excursion",
        "transfer",
        "rental",
        "package",
        "other",
      ],
      smart_quote_source: ["manual", "orchestrator", "package", "external"],
      smart_quote_source_type: ["internal", "provider", "api", "manual"],
      smart_quote_status: [
        "draft",
        "calculating",
        "ready",
        "sent",
        "accepted",
        "rejected",
        "expired",
      ],
      smart_quote_version_status: ["draft", "published", "retired"],
      tariff_condition_type: [
        "nights",
        "operating_days",
        "min_advance_days",
        "group_size",
        "promotion",
        "restriction",
        "other",
      ],
      tariff_season_type: ["high", "mid", "low", "special"],
      tariff_status: ["draft", "active", "inactive", "archived"],
      timeline_visibility: ["internal", "client"],
      transport_collection_status: [
        "not_applicable",
        "pending",
        "collected",
        "reported",
      ],
      transport_payment_mode: [
        "prepaid_viae",
        "direct_to_driver",
        "partial",
        "pending",
      ],
      transport_service_status: [
        "pending",
        "requested",
        "assigned",
        "accepted",
        "in_transit",
        "completed",
        "cancelled",
        "rejected",
        "en_route",
        "at_origin",
      ],
      transport_service_type: [
        "taxi",
        "airport_transfer",
        "tourist_transfer",
        "intercity_transfer",
        "private_transfer",
        "corporate_transfer",
        "group_transfer",
        "driver_excursion",
        "other",
      ],
      transport_settlement_status: ["pending", "in_review", "settled"],
      trip_type: [
        "vacation",
        "family",
        "adventure",
        "honeymoon",
        "corporate",
        "getaway",
        "other",
      ],
      vehicle_type: [
        "sedan",
        "suv",
        "van",
        "minibus",
        "bus",
        "pickup",
        "motorcycle",
        "accessible",
        "other",
      ],
    },
  },
} as const
